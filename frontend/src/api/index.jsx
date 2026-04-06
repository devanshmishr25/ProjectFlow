import axios from "axios";

// --- DEPLOYMENT INSTRUCTIONS ---
// When you deploy your backend, replace the localhost URL below with your actual deployed backend link.
// For example: const BACKEND_URL = "https://your-deployed-backend.onrender.com/api";
const BACKEND_URL = "https://projectflow-eayi.onrender.com/api";

const api = axios.create({
  baseURL: BACKEND_URL,
});

export default api;
