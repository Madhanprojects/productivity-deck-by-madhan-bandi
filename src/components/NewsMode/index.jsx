import { useEffect, useState } from "react";

import FilterPanel from "./FilterPanel";
import NewsHeader from "./Header/Header";
import NewsList from "./List";

import newsApi from "../../apis/news";

const NewsMode = () => {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const fetchNews = async filters => {
    try {
      setIsLoading(true);
      setError("");

      const categories = filters?.categories || [];
      const keyword = filters?.keyword?.trim() || "";
      const publicationDate = filters?.publicationDate || "";

      const selectedCategories = categories.length ? categories : [null];

      const responses = await Promise.all(
        selectedCategories.map(category =>
          newsApi.fetchNews({
            ...(keyword && { q: keyword }),
            ...(category && { category }),
            pageSize: 100,
          })
        )
      );

      let fetchedArticles = responses.flatMap(
        response => response.data.articles || []
      );

      fetchedArticles = [
        ...new Map(
          fetchedArticles.map(article => [article.url, article])
        ).values(),
      ];

      if (publicationDate) {
        fetchedArticles = fetchedArticles.filter(article => {
          const articleDate = article.publishedAt?.slice(0, 10);

          return articleDate && articleDate >= publicationDate;
        });
      }

      setArticles(fetchedArticles);
    } catch (error) {
      console.log("News API Error:", error.response?.data || error);

      setError("Unable to fetch news. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews({});
  }, []);

  return (
    <div className="min-h-screen bg-white p-6 font-sans">
      <NewsHeader onFilterClick={() => setShowFilters(true)} />
      <NewsList articles={articles} error={error} isLoading={isLoading} />
      {showFilters && (
        <FilterPanel
          onApplyFilters={fetchNews}
          onClearFilters={() => fetchNews({})}
          onClose={() => setShowFilters(false)}
        />
      )}
    </div>
  );
};

export default NewsMode;
