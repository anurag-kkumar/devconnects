
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // 1. Basic Information
    username: {
      type: String,
      trim: true,
      sparse: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    bio: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    degree: {
      type: String,
      default: "",
    },

    // 2. Technical Skills
    primaryRole: {
      type: String,
      default: "",
    },
    interest: {
      type: [String],
      default: [],
    },
    techSkills: {
      type: [String],
      default: [],
    },
    programmingLanguages: {
      type: [String],
      default: [],
    },
    frameworks: {
      type: [String],
      default: [],
    },
    tools: {
      type: [String],
      default: [],
    },
    experienceLevel: {
      type: String,
      default: "",
    },

    // 3. Coding Profiles
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    leetcode: { type: String, default: "" },
    codeforces: { type: String, default: "" },
    portfolio: { type: String, default: "" },
    otherProfiles: {
      type: [String],
      default: [],
    },

    // 4. Projects & Experience
    projects: [
      {
        title: { type: String, default: "" },
        description: { type: String, default: "" },
        technologies: { type: [String], default: [] },
        projectUrl: { type: String, default: "" },
      },
    ],
    experience: {
      type: String,
      default: "",
    },

    // 5. Collaboration Preferences
    lookingFor: {
      type: String,
      default: "",
    },
    preferredRoles: {
      type: [String],
      default: [],
    },
    collaborationInterests: {
      type: [String],
      default: [],
    },
    availability: {
      type: String,
      default: "",
    },
    collaborationType: {
      type: String,
      default: "",
    },

    // 6. Achievements & Education
    college: {
      type: String,
      default: "",
    },
    graduationYear: {
      type: String,
      default: "",
    },
    certifications: {
      type: [String],
      default: [],
    },
    achievements: {
      type: [String],
      default: [],
    },

    // Resume
    resume: {
      type: String,
      default: "",
    },

    // 7. Connection Requests
    connectionRequests: [
      {
        from: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        to: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        status: {
          type: String,
          enum: ["pending", "accepted", "rejected"],
          default: "pending",
        },
        message: {
          type: String,
          default: "",
        },
        dateRequested: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // 8. Accepted Connections
    connections: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;