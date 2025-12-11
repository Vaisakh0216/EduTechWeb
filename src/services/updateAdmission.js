import axiosInstance from "../config/axiosConfig";

export const updateAdmission = async (id, admissionData) => {
  try {
    const response = await axiosInstance.put(
      `/updateAdmission/${id}`,
      admissionData
    );
    return response.data;
  } catch (error) {
    throw new Error("Error updating admission");
  }
};
