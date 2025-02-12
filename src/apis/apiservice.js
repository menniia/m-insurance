import api from "./api";


// get currency
export const getCurrency = async () => {
    try {
      const response = await api.get("getcurrency");
      return response.data;
    } catch (error) {
      throw error.response?.data || "Failed to fetch curency";
    }
  };

  // get currency
export const getUsage = async () => {
    try {
      const response = await api.get("getusages");
      return response.data;
    } catch (error) {
      throw error.response?.data || "Failed to fetch Vehicle usage";
    }
  };