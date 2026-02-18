import axios from "./axiosConfig";

export const getAllSnookerTables = () => {
  return axios.get("/snooker-tables");
};

export const createSnookerTable = (data) => {
  return axios.post("/snooker-tables", data);
};

export const deleteSnookerTable = (id) => {
  return axios.delete(`/snooker-tables/${id}`);
};

