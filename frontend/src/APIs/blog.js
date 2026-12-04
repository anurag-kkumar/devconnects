
import axios from "axios";

const url = "http://localhost:8080";

// Upload a new blog
export const uploadBlog = async (data) => {
  try {
    const res = await axios.post(`${url}/uploadBlog`, data);
    return res.data;
  } catch (error) {
    console.error(
      "Error uploading blog:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Fetch all blogs
export const getAllBlogs = async () => {
  try {
    const res = await axios.get(`${url}/getAllBlogs`);
    return res.data;
  } catch (error) {
    console.error(
      "Error fetching blogs:",
      error.response?.data || error.message
    );
    throw error;
  }
};