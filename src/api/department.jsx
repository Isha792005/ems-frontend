import api from "./Axios"

export const createDep=(data) => {
    return api.post("/department/createdep",data)
}

export const getDep = () => {
    return api.get("/department/getdep")
}