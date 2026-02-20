import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://smart-hydration-tracker-app-backend.onrender.com",
    withCredentials: true,
});

axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

export default axiosInstance;