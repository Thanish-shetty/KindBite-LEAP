import api from "../api/axios";
export const dashboardService = {
  async donor() {
    return (await api.post("/donation/donorDashboard")).data.statistics;
  },
  async volunteer() {
    return (await api.post("/donation/volunteerDashboard")).data.statistics;
  },
};
