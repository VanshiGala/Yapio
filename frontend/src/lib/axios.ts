import axios from "axios";

export const axiosInstance = axios.create({
    baseURL:"http://localhost:8080/api", //backend port
    withCredentials:true
})