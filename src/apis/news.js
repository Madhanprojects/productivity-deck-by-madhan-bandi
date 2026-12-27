import axiosInstance from "./axios";

const fetchNews = params =>
  axiosInstance.get("/top-headlines", {
    params: {
      country: "us",
      ...params,
      apiKey: process.env.REACT_APP_NEWS_API_KEY,
    },
  });

const newsApi = { fetchNews };

export default newsApi;
