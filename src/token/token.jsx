const secret_token = "unique_key"

export const getToken = () => {
    return localStorage.getItem(secret_token)
}
export const createToken = (token) => {
     localStorage.setItem(secret_token,token)
}

export const clearToken = () => {
     localStorage.removeItem(secret_token)
}