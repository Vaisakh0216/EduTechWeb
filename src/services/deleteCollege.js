import axiosInstance from "../config/axiosConfig";

export const deleteCollege = async (id) => {
  try {
    const response = await axiosInstance.delete(`institutions/${id}`);
    return response.data;
  } catch (error) {
    throw new Error("Error deleting transaction");
  }
};
