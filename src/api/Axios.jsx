import axios from "axios"
import { API_URL } from "../constants/api"
import { clearToken, getToken } from "../token/token"

const api = axios.create({
    baseURL: API_URL,
    timeout: 10000,
   
})

api.interceptors.request.use(
    (config) => {
        const token = getToken()
        if (token) {
            config.headers.Authorization=`Bearer ${token}`
        }
        return config
    },
    (error)=>Promise.reject(error)
)

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const token = getToken()
        if (error.response ?.status === 401) {
            clearToken()
            window.location.href = "/login"
        }
        return Promise.reject(error)
    }
)
export default api