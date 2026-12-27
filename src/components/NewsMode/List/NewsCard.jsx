const NewsCard = ({ article }) => {
  const { title, description, author, publishedAt, urlToImage, url } = article;

  return (
    <div className="flex gap-8 border-b border-gray-200 py-6">
      <div className="min-w-0 flex-1">
        <a
          className="text-lg font-semibold text-gray-900 hover:text-blue-600"
          href={url}
          rel="noreferrer"
          target="_blank"
        >
          {title}
        </a>
        <p className="mt-3 text-sm leading-6 text-gray-600">
          {description || "No description available."}
        </p>
        <div className="mt-4 flex gap-4 text-xs text-gray-500">
          <span>{author || "Unknown author"}</span>
          <span>
            {publishedAt ? new Date(publishedAt).toLocaleDateString() : ""}
          </span>
        </div>
      </div>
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
