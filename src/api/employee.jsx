import api from "./Axios"

export const addEmployee = (formData) => {
    return api.post("/employee/add", formData)
}
export const getEmployee = () => {
    return api.get("/employee/get")
}

export const getbyId = (id) => {
    return api.get(`/employee/get/${id}`)
    
}

export const editEmployee = (id, formData) => {
    return api.patch(`/employee/update/${id}`, formData)
    
}

export const deleteEmployee = (id) => {
    return api.delete(`/employee/delete/${id}`)
}