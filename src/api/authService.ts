import api from './axios';

export const loginApi = (data: {email: string; password: string}) => {
    return api.post("/api/auth/login", data);
}

export const registerApi = (data:any) => {
    return api.post("/api/auth/register", data);
}