import axiosInstance from './axiosInstance';


export const login = (data: { username: string, password: string }) => {
  return axiosInstance.post('/auth/login', data);
};

export const register = (data: { username: string, password: string }) => {
  return axiosInstance.post('/auth/register', data);
};

export const homepage = (data: { username: string, password: string }) => {
  return axiosInstance.post('/auth/home', data);
};

export const users = (username?: string) => {
  return axiosInstance.get('/user/search', {
    params: username ? { username } : {}
  });
};

export const getUserProfile = () => {
  return axiosInstance.get('/user/profile');
};

export const updateUserProfile = (data: { username: string; email: string; number?: string }) => {
  return axiosInstance.patch('/user/updateProfile', data);
};
