import axiosInstance from "../config/axiosConfig";

export const updateTransction = async (id, transData) => {
  try {
    const response = await axiosInstance.put(`/transactions/${id}`, transData);
    return response.data;
  } catch (error) {
    throw new Error("Error updating admission");
  }
};
