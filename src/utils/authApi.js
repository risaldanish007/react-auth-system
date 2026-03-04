import axios from "axios";

const API_URL = "http://localhost:3001/users";

export const checkUsername = async (username) => {
  const res = await axios.get(`${API_URL}?username=${username}`);
  return res.data.length > 0;
};

export const registerUser = async (userData) => {
  const res = await axios.post(API_URL, userData);
  return res.data;
};

export const loginUser = async (email) => {
  const res = await axios.get(`${API_URL}?email=${email}`);
  return res.data[0]; 
};

export const getUserById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};