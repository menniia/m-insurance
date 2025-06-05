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

  // get usage
export const getUsage = async () => {
    try {
      const response = await api.get("getusages");
      return response.data;
    } catch (error) {
      throw error.response?.data || "Failed to fetch Vehicle usage";
    }
  };

   // get usage
export const getCover = async () => {
  try {
    const response = await api.get("getcoveragetype");
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch Vehicle Cover";
  }
};

  // get usage
  export const getCoverPeriod = async () => {
    try {
      const response = await api.get("getcoverperiod");
      return response.data;
    } catch (error) {
      throw error.response?.data || "Failed to fetch Vehicle Cover";
    }
  };

  // get usage
  export const getNCD = async () => {
    try {
      const response = await api.get("getncd");
      return response.data;
    } catch (error) {
      throw error.response?.data || "Failed to fetch NCD";
    }
  };

export const getRegistration = async () => {
  try {
    const response = await api.get("getregistrationtype");
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch Vehicle Cover";
  }
};

export const getMake = async () => {
  try {
    const response = await api.get("getvehiclemake");
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch Vehicle Cover";
  }
};

export const getModel = async () => {
  try {
    const response = await api.get("getvehiclemodel");
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch Vehicle Cover";
  }
};

export const getColor = async () => {
  try {
    const response = await api.get("getvehiclecolor");
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch Vehicle Cover";
  }
};

export const getCoverType = async () => {
  try {
    const response = await api.get("getcoveragetype");
    return response.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch Vehicle Cover";
  }
};