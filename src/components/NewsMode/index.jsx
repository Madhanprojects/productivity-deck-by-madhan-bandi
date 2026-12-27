import { useEffect, useState } from "react";

import newsApi from "apis/news";

import NewsHeader from "./Header/Header";
import NewsList from "./List";

const NewsMode = () => {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchNews = async () => {
    try {
      setIsLoading(true);
      setError("");

      const response = await newsApi.fetchNews();

      setArticles(response.data.articles || []);
    } catch (error) {
      console.log("News API Error:", error);
      console.log("Response:", error.response?.data);

      setError("Unable to fetch news. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-white p-6 font-sans">
      <NewsHeader />
      <NewsList articles={articles} error={error} isLoading={isLoading} />
    </div>
  );
};

export default NewsMode;
