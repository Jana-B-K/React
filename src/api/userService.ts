import api from './axios';

export const getProfileApi = () => {
    return api.get("/user/profile");
}