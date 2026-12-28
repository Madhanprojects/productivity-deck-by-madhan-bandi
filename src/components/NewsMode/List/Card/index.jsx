import Data from "./Data";

const NewsCard = ({ article }) => {
  const { title, description, author, publishedAt, urlToImage, url } = article;

  return (
    <div className="flex gap-8 border-b border-gray-200 py-6">
      <Data {...{ title, description, author, publishedAt, url }} />
      {urlToImage && (
        <div className="h-32 w-48 flex-shrink-0 overflow-hidden rounded-md">
          <img
            alt={title}
            className="h-full w-full object-cover"
            src={urlToImage}
          />
        </div>
      )}
    </div>
  );
};

export default NewsCard;
