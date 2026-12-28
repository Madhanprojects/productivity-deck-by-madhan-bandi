import { NoData, Pagination } from "neetoui";
import { isEmpty } from "ramda";
import { useTranslation } from "react-i18next";

import NewsCard from "./Card";
import { PAGE_SIZE } from "./constants";

import PageLoader from "../../commons/PageLoader";
import { INITIAL_PAGE } from "../constants";

const NewsList = ({
  articles,
  totalResults,
  isLoading,
  error,
  currentPage,
  onPageChange,
  isFetching,
}) => {
  const { t } = useTranslation();

  if (isLoading || isFetching) return <PageLoader />;

  if (error) {
    return (
      <div className="m-40 flex justify-center">
        <NoData title={t("news.error")} />
      </div>
    );
  }

  if (isEmpty(articles)) {
    return (
      <div className="m-40 flex justify-center">
        <NoData title={t("news.noArticles")} />
      </div>
    );
  }

  const cappedTotalResults = Math.min(totalResults, 100);
  const maxPages = Math.ceil(cappedTotalResults / PAGE_SIZE);

  return (
    <>
      <div className="mb-32 pb-20">
        {articles.map((article, index) => (
          <NewsCard article={article} key={article.url || index} />
        ))}
      </div>
      {totalResults > PAGE_SIZE && (
        <div className="fixed bottom-0 left-60 right-0 z-30 flex justify-center border-t bg-white px-6 py-4">
          <Pagination
            count={cappedTotalResults}
            navigate={onPageChange}
            pageNo={currentPage > maxPages ? INITIAL_PAGE : currentPage}
            pageSize={PAGE_SIZE}
          />
        </div>
      )}
    </>
  );
};

export default NewsList;
