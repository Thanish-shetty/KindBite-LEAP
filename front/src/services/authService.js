import api from "../api/axios";

export const authService = {
  async login(payload) {
    return (await api.post("/auth/login", payload)).data;
  },
  async register(payload) {
    return (await api.post("/auth/register", payload)).data;
  },
  async logout() {
    return (await api.post("/auth/logout")).data;
  },
};
