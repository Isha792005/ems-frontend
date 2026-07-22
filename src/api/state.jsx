import api from "./Axios"

export const createstate = (data) => {
    return api.post("/state/createState",data)
}
export const getState = () => {
    return api.get("/state/getState")
    
}