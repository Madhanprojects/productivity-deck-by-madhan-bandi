import { Pagination } from "neetoui";

import NewsCard from "./NewsCard";

const PAGE_SIZE = 10;

const NewsList = ({
  articles,
  isLoading,
  error,
  currentPage,
  onPageChange,
}) => {
  if (isLoading) {
    return <p className="mt-8 text-center">Loading news...</p>;
  }

  if (error) {
    return <p className="mt-8 text-center text-red-500">{error}</p>;
  }

  if (!articles.length) {
    return <p className="mt-8 text-center">No news articles found.</p>;
  }

  const page = Math.max(1, Number(currentPage) || 1);
  const startIndex = (page - 1) * PAGE_SIZE;

  const paginatedArticles = articles.slice(startIndex, startIndex + PAGE_SIZE);

  console.log({
    totalArticles: articles.length,
    currentPage: page,
    displayedArticles: paginatedArticles.length,
  });

  return (
    <div className="mt-8">
      {paginatedArticles.map((article, index) => (
        <NewsCard article={article} key={article.url || index} />
      ))}
      {articles.length > PAGE_SIZE && (
        <div className="mt-8 flex justify-center">
          <Pagination
            count={articles.length}
            navigate={onPageChange}
            pageNo={page}
            pageSize={PAGE_SIZE}
          />
        </div>
      )}
    </div>
  );
};

export default NewsList;
