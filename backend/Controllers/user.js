
import User from "./../Modals/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import cloudinary from "../cloudconfig.js";

// Helper: remove password before sending user data to frontend
const sanitizeUser = (user) => {
  const userObject = user.toObject();
  delete userObject.password;
  return userObject;
};

// Helper: convert FormData values into arrays
const parseArray = (value) => {
  if (value === undefined || value === null || value === "") {
    return [];
  }

  if (Array.isArray(value)) {
    return value;
  }

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed;
  } catch (error) {
    // Support comma-separated values as a fallback
  }

  return value.split(",").map((item) => item.trim()).filter(Boolean);
};

// Helper: safely parse projects sent through FormData
const parseProjects = (value) => {
  if (!value) return [];

  let projects = value;

  if (typeof value === "string") {
    try {
      projects = JSON.parse(value);
    } catch (error) {
      throw new Error("Invalid projects data");
    }
  }

  if (!Array.isArray(projects)) {
    throw new Error("Projects must be an array");
  }

  return projects.map((project) => ({
    title: project.title || "",
    description: project.description || "",
    technologies: parseArray(project.technologies),
    projectUrl: project.projectUrl || "",
  }));
};

// ================= SIGN UP =================

export const signUp = async (req, res) => {
  try {
    const { email, name, password } = req.body;

    if (!email || !name || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      email: normalizedEmail,
      name,
      password: hashedPassword,
    });

    await newUser.save();

    const token = jwt.sign(
      { email: newUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.status(201).json({
      message: "User registered",
      user: sanitizeUser(newUser),
      token,
    });
  } catch (error) {
    console.error("Signup error:", error);

    return res.status(500).json({
      message: "Error during signup",
      error: error.message,
    });
  }
};

// ================= LOGIN =================

export const logIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(404).json({
        message: "User does not exist",
        status: -1,
      });
    }

    const isPwdValid = await bcrypt.compare(password, user.password);

    if (!isPwdValid) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      message: "Login Successful",
      user: sanitizeUser(user),
      token,
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Error during login",
    });
  }
};

// ================= GET ALL USERS =================

export const getAllUsers = async (req, res) => {
  try {
    const userList = await User.find({})
      .select("-password");

    return res.status(200).json({
      message: "Users found",
      userList,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to retrieve users",
      error: error.message,
    });
  }
};

// ================= UPDATE USER PROFILE =================

export const updateUser = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "User email is required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Fields that can be updated through the profile form
    const stringFields = [
      "name",
      "username",
      "bio",
      "location",
      "degree",
      "primaryRole",
      "experienceLevel",
      "github",
      "linkedin",
      "leetcode",
      "codeforces",
      "portfolio",
      "experience",
      "lookingFor",
      "availability",
      "collaborationType",
      "college",
      "graduationYear",
    ];

    const arrayFields = [
      "interest",
      "techSkills",
      "programmingLanguages",
      "frameworks",
      "tools",
      "otherProfiles",
      "preferredRoles",
      "collaborationInterests",
      "certifications",
      "achievements",
    ];

    // Update normal text fields
  stringFields.forEach((field) => {
  if (req.body[field] !== undefined) {
    if (field === "username" && !req.body[field].trim()) {
      user.set("username", undefined);
    } else {
      user[field] = req.body[field];
    }
  }
});

    // Update array fields
    arrayFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        user[field] = parseArray(req.body[field]);
      }
    });

    // Update projects
    if (req.body.projects !== undefined) {
      user.projects = parseProjects(req.body.projects);
    }

    // Resume upload
    const resume = req.files?.resume;

    if (resume) {
      if (!resume.tempFilePath) {
        return res.status(400).json({
          message: "Resume temporary file path not found",
        });
      }

      const isPdf =
        resume.mimetype === "application/pdf" &&
        resume.name.toLowerCase().endsWith(".pdf");

      if (!isPdf) {
        return res.status(400).json({
          message: "Only PDF resumes are allowed",
        });
      }

      const maxSize = 5 * 1024 * 1024;

      if (resume.size > maxSize) {
        return res.status(400).json({
          message: "Resume size must be less than 5 MB",
        });
      }

      const safeFileName = resume.name
        .replace(/[^a-zA-Z0-9._-]/g, "_");

      const uploadResult = await cloudinary.uploader.upload(
        resume.tempFilePath,
        {
          folder: "devconnect/resumes",
          resource_type: "raw",
          public_id: `${Date.now()}-${safeFileName}`,
          overwrite: false,
        }
      );

      user.resume = uploadResult.secure_url;
    }

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("Profile update error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Username or email already exists",
      });
    }

    return res.status(500).json({
      message: "Failed to update user",
      error: error.message,
    });
  }
};

// ================= GET CONNECTIONS =================

export const getConnections = async (req, res) => {
  const { userId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({
      message: "Valid user ID is required",
    });
  }

  try {
    const user = await User.findById(userId).populate(
      "connections",
      "name username email degree techSkills primaryRole bio"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "Connections retrieved successfully",
      connections: user.connections,
    });
  } catch (error) {
    console.error("Error fetching connections:", error);

    return res.status(500).json({
      message: "Failed to retrieve connections",
      error: error.message,
    });
  }
};

// ================= ACCEPT CONNECTION REQUEST =================

export const acceptConnectionRequest = async (req, res) => {
  const { userId, requesterId } = req.body;

  try {
    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(requesterId)
    ) {
      return res.status(400).json({
        message: "Invalid user IDs",
      });
    }

    const user = await User.findById(userId);
    const requester = await User.findById(requesterId);

    if (!user || !requester) {
      return res.status(404).json({
        message: "User(s) not found",
      });
    }

    const requestIndex = user.connectionRequests.findIndex(
      (request) =>
        request.from?.toString() === requesterId &&
        request.status === "pending"
    );

    if (requestIndex === -1) {
      return res.status(404).json({
        message: "No pending request found",
      });
    }

    user.connectionRequests[requestIndex].status = "accepted";

    // Avoid duplicate connections
    if (!user.connections.some((id) => id.toString() === requesterId)) {
      user.connections.push(requesterId);
    }

    if (!requester.connections.some((id) => id.toString() === userId)) {
      requester.connections.push(userId);
    }

    await user.save();
    await requester.save();

    return res.status(200).json({
      message: "Connection accepted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error accepting connection",
      error: error.message,
    });
  }
};

// ================= SEND CONNECTION REQUEST =================

export const sendConnectionRequest = async (req, res) => {
  const { fromId, toId, message } = req.body;

  try {
    if (
      !mongoose.Types.ObjectId.isValid(fromId) ||
      !mongoose.Types.ObjectId.isValid(toId)
    ) {
      return res.status(400).json({
        message: "Invalid user IDs provided",
      });
    }

    if (fromId === toId) {
      return res.status(400).json({
        message: "You cannot connect with yourself",
      });
    }

    const sender = await User.findById(fromId);
    const receiver = await User.findById(toId);

    if (!sender || !receiver) {
      return res.status(404).json({
        message: "User(s) not found",
      });
    }

    const alreadyConnected = sender.connections.some(
      (id) => id.toString() === toId
    );

    if (alreadyConnected) {
      return res.status(400).json({
        message: "You are already connected",
      });
    }

    const existingRequest = receiver.connectionRequests.find(
      (request) =>
        request.from?.toString() === fromId &&
        request.status === "pending"
    );

    if (existingRequest) {
      return res.status(400).json({
        message: "Request already sent",
      });
    }

    receiver.connectionRequests.push({
      from: fromId,
      to: toId,
      message: message || "",
    });

    await receiver.save();

    return res.status(200).json({
      message: "Request sent successfully",
    });
  } catch (error) {
    console.error("Error in sendConnectionRequest:", error);

    return res.status(500).json({
      message: "Error sending request",
      error: error.message,
    });
  }
};

// ================= REMOVE CONNECTION / REQUEST =================

export const removeConnectionRequest = async (req, res) => {
  const { fromId, toId } = req.body;

  try {
    if (
      !mongoose.Types.ObjectId.isValid(fromId) ||
      !mongoose.Types.ObjectId.isValid(toId)
    ) {
      return res.status(400).json({
        message: "Invalid user IDs",
      });
    }

    const sender = await User.findById(fromId);
    const receiver = await User.findById(toId);

    if (!sender || !receiver) {
      return res.status(404).json({
        message: "User(s) not found",
      });
    }

    sender.connectionRequests = sender.connectionRequests.filter(
      (request) =>
        request.to?.toString() !== toId &&
        request.from?.toString() !== toId
    );

    receiver.connectionRequests = receiver.connectionRequests.filter(
      (request) =>
        request.to?.toString() !== fromId &&
        request.from?.toString() !== fromId
    );

    sender.connections = sender.connections.filter(
      (id) => id.toString() !== toId
    );

    receiver.connections = receiver.connections.filter(
      (id) => id.toString() !== fromId
    );

    await sender.save();
    await receiver.save();

    return res.status(200).json({
      message: "Connection request removed successfully",
    });
  } catch (error) {
    console.error("Error removing connection:", error);

    return res.status(500).json({
      message: "Error removing request",
      error: error.message,
    });
  }
};

// ================= GET PENDING REQUESTS =================

export const getPendingRequests = async (req, res) => {
  const { userId } = req.params;

  try {
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(userId).populate(
      "connectionRequests.from",
      "name username email degree techSkills primaryRole"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const pendingRequests = user.connectionRequests.filter(
      (request) => request.status === "pending" && request.from
    );

    return res.status(200).json({
      pendingRequests,
    });
  } catch (error) {
    console.error("Error fetching pending requests:", error);

    return res.status(500).json({
      message: "Error fetching requests",
      error: error.message,
    });
  }
};
