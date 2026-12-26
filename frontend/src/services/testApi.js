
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
