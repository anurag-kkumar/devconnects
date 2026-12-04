
import axios from "axios";

const url = "http://localhost:8080";

// Axios instance
const API = axios.create({
  baseURL: url,
});

// ================= SIGN UP =================

export const signUp = async (data) => {
  try {
    return await API.post("/signUp", data);
  } catch (error) {
    console.error(
      "Signup error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ================= LOGIN =================

export const logIn = async (data) => {
  try {
    return await API.post("/logIn", data);
  } catch (error) {
    console.error(
      "Login error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ================= GET ALL USERS =================

export const getAllUsers = async () => {
  try {
    return await API.get("/getAllUsers");
  } catch (error) {
    console.error(
      "Get users error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ================= UPDATE USER PROFILE =================

export const updateUser = async (data) => {
  try {
    // Axios automatically sets the multipart boundary for FormData.
    return await API.patch("/updateUser", data);
  } catch (error) {
    console.error(
      "Profile update error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ================= GET CONNECTIONS =================

export const getConnections = async (userId) => {
  try {
    return await API.get(`/getConnections/${userId}`);
  } catch (error) {
    console.error(
      "Get connections error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ================= ACCEPT CONNECTION REQUEST =================

export const acceptConnectionRequest = async (data) => {
  try {
    const response = await API.post("/acceptConnectionRequest", data);
    return response.data;
  } catch (error) {
    console.error(
      "Accept connection error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ================= SEND CONNECTION REQUEST =================

export const sendConnectionRequest = async (data) => {
  try {
    const response = await API.post("/sendConnectionRequest", data);
    return response.data;
  } catch (error) {
    console.error(
      "Send connection error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ================= REMOVE CONNECTION REQUEST =================

export const removeConnectionRequest = async (data) => {
  try {
    const response = await API.post("/removeConnectionRequest", data);
    return response.data;
  } catch (error) {
    console.error(
      "Remove connection error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ================= GET PENDING REQUESTS =================

export const getPendingRequests = async (userId) => {
  try {
    const response = await API.get(`/pendingRequests/${userId}`);
    return response.data;
  } catch (error) {
    console.error(
      "Get pending requests error:",
      error.response?.data || error.message
    );
    throw error;
  }
};
