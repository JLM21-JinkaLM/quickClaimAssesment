import axios from "axios";

const API_URL = "http://localhost:5000/api/claims";

export const fetchClaimById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};
