import axios from "axios";

const EMPLOYE_MANAGEMENT_API =
  "https://6884c142745306380a394581.mockapi.io/api/v1";

export const findEmployes = async () => {
  let result = null;
  try {
    result = await axios.get(`${EMPLOYE_MANAGEMENT_API}/employe`);
  } catch (e) {
    console.log("Find employes API error: " + e);
  }
  return result;
};

export const findEmploye = async (employeId) => {
  let result = null;
  try {
    result = await axios.get(`${EMPLOYE_MANAGEMENT_API}/employe/${employeId}`);
  } catch (e) {
    console.log("Find employe API error: " + e);
  }
  return result;
};

export const createEmploye = async (employe) => {
  let result = null;
  try {
    result = await axios.post(`${EMPLOYE_MANAGEMENT_API}/employe`, employe);
  } catch (e) {
    console.log("Create employe API error: " + e);
  }
  return result;
};

export const updateEmploye = async (employe) => {
  let result = null;
  try {
    result = await axios.put(
      `${EMPLOYE_MANAGEMENT_API}/employe/${employe.id}`,
      employe
    );
  } catch (e) {
    console.log("Update employe API error: " + e);
  }
  return result;
};

export const deleteEmploye = async (employeId) => {
  let result = null;
  try {
    result = await axios.delete(
      `${EMPLOYE_MANAGEMENT_API}/employe/${employeId}`
    );
  } catch (e) {
    console.log("Delete employe API error: " + e);
  }
  return result;
};

