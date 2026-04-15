import axios from "axios";

const ENV = process.env.EXPO_PUBLIC_API_URL;
const BASE_URL = ENV?.replace(/\/$/, "") ?? "";

export const getPosts = () => {
  return axios.get(`${BASE_URL}/posts`);
};

export const getPostDetail = (id: number) => {
  return axios.get(`${BASE_URL}/posts/${id}`);
};

export const getUserDetail = (id: number) => {
  return axios.get(`${BASE_URL}/users/${id}`);
};

export const getPostComments = (postId: number) => {
  return axios.get(`${BASE_URL}/comments`, {
    params: {
      postId,
    },
  });
};

export const postData = (data: {
  title: string;
  body: string;
  userId: number;
}) => {
  return axios.post(`${BASE_URL}/posts`, data);
};
