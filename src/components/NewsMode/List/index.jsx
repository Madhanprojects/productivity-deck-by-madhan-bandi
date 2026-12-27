import NewsCard from "./NewsCard";

const NewsList = ({ articles, isLoading, error }) => {
  if (isLoading) {
    return <p className="mt-8 text-center">Loading news...</p>;
  }

  if (error) {
    return <p className="mt-8 text-center text-red-500">{error}</p>;
  }

  if (!articles.length) {
    return <p className="mt-8 text-center">No news articles found.</p>;
  }

  return (
    <div className="mt-8">
      {articles.map((article, index) => (
        <NewsCard article={article} key={article.url || index} />
      ))}
    </div>
  );
};

export default NewsList;
