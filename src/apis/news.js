import axios from "axios";

const fetchNews = params => axios.get("/top-headlines", { params });
const searchNews = params => axios.get("/everything", { params });
const fetchSources = () => axios.get("/top-headlines/sources");

const newsApi = {
  fetchNews,
  searchNews,
  fetchSources,
};

export default newsApi;
