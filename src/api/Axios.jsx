import axios from "axios";
import { API_URL } from "../constants/api";
import { clearToken, getToken } from "../token/token";

const api = axios.create({
    baseURL: API_URL,
    timeout: 60000,
    withCredentials: true,
});

api.interceptors.request.use((config)=>{

    const token = getToken();

    if(token && !config.url.includes("/auth/login")){
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});


api.interceptors.response.use(
    (response)=>response,
    (error)=>{

        console.log(error.response?.data);

        if(error.response?.status === 401){
            clearToken();
            window.location.href="/login";
        }

        return Promise.reject(error);
    }
);


export default api;
