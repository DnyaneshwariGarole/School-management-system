import axios from "axios";

const BASE_URL = process.env.REACT_APP_BACKEND_URL;

export const saveAdmission = (admissionData) => {
  return axios.post(`${BASE_URL}/api/admissions`, admissionData);
};
