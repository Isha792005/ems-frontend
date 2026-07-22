import api from "./Axios"

export const createCity = (data) => {
    return api.post("/city/createcity",data)
}

export const getCity = () => {
    return api.get("/city/getcity")
}

export const getIdCity = (id) => {
    return api.get(`/city/cityget/${id}`)
    
}
export const getCityByState = (stateid) => {
    return api.get(`/city/state/${id}`)
}