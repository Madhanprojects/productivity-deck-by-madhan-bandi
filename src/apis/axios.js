import axios from "axios";
import { keysToCamelCase } from "neetocist";

const transformResponseKeysToCamelCase = response => {
  if (response.data) response.data = keysToCamelCase(response.data);
};

const responseInterceptors = () => {
  axios.interceptors.response.use(response => {
    transformResponseKeysToCamelCase(response);

    return response.data;
  });
};

export default function initializeAxios() {
  axios.defaults.baseURL = "https://newsapi.org/v2";
  axios.defaults.params = {
    apiKey: process.env.REACT_APP_NEWS_API_KEY,
  };

  responseInterceptors();
}
