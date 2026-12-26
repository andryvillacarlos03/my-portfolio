
import api from "./api";

export const testApiConnection = async () => {
    try {
        const response = await api.get("/test");

        console.log("API Response:", response.data);

        return response.data;
    } catch (error) {
        console.error("API Connection Error:", error);

        throw error;
    }
};

export const testDatabaseConnection = async () => {
    try {
        const response = await api.get("/db-test");

        console.log("DB Response:", response.data);

        return response.data;
    } catch (error) {
        console.error("DB Connection Error:", error.response?.data ?? error);

        throw error;
    }
};
