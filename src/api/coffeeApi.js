import axiosClient from './axiosClient';

export const fetchMenuItems = async () => {
  const response = await axiosClient.get('/menu.json');
  return response.data;
};

export const fetchCategories = async () => {
  const response = await axiosClient.get('/categories.json');
  return response.data;
};

export const fetchShopInfo = async () => {
  const response = await axiosClient.get('/shopInfo.json');
  return response.data;
};
