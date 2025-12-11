import axiosInstance from "../config/axiosConfig";

export const deleteTransaction = async (id) => {
  try {
    const response = await axiosInstance.delete(`transactions/${id}`);
    return response.data;
  } catch (error) {
    throw new Error("Error deleting transaction");
  }
};
