
const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";
export const ENDPOINTS = {
  auth: {
    hcpLogin: `${API_BASE}/auth/hcp/login`
  }
};
