import api from "../api/axios";
const base = "/donation";
const assignmentKey = () => {
  try {
    const profile = JSON.parse(localStorage.getItem("kindbright_profile"));
    return `kindbright_assignments_${profile?.id || "current"}`;
  } catch {
    return "kindbright_assignments_current";
  }
};
const readAssignments = () => {
  try {
    return JSON.parse(localStorage.getItem(assignmentKey())) || [];
  } catch {
    return [];
  }
};
const saveAssignment = (donation) => {
  const items = readAssignments().filter((item) => item._id !== donation._id);
  localStorage.setItem(assignmentKey(), JSON.stringify([donation, ...items]));
};
export const donationService = {
  async create(values, image) {
    const body = new FormData();
    Object.entries(values).forEach(([k, v]) => {
      if (v !== undefined && v !== "") body.append(k, v);
    });
    body.append("img", image);
    return (await api.post(`${base}/donate`, body)).data;
  },
  async mine() {
    return (await api.get(`${base}/myDonations`)).data.data || [];
  },
  async available() {
    return (await api.get(`${base}/available`)).data.Alldonations || [];
  },
  async get(id) {
    return (await api.get(`${base}/${id}`)).data.info;
  },
  async update(id, values) {
    return (await api.patch(`${base}/${id}`, values)).data;
  },
  async cancel(id) {
    return (await api.patch(`${base}/${id}/cancel`)).data;
  },
  assignments() {
    return readAssignments();
  },
  async claim(id) {
    const result = (await api.post(`${base}/${id}/claim`)).data;
    if (result.donation) saveAssignment(result.donation);
    return result;
  },
  async collect(id) {
    const result = (await api.post(`${base}/${id}/collect`)).data;
    if (result.donation) saveAssignment(result.donation);
    return result;
  },
  async deliver(id) {
    const result = (await api.post(`${base}/${id}/delivered`)).data;
    if (result.donation) saveAssignment(result.donation);
    return result;
  },
};
