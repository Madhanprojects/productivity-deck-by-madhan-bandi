import { useQuery } from "react-query";

import newsApi from "../../apis/news";
import { PAGE_SIZE } from "../../constants";

const fetchNews = async ({ queryKey }) => {
  const [, filters] = queryKey;

  const { keyword, categories, publicationDate, sources, page } = filters;

  const params = {
    page: page || 1,
    pageSize: PAGE_SIZE,
  };

  if (categories?.length) {
    const responses = await Promise.all(
      categories.map(category =>
        newsApi.fetchNews({
          ...params,
          category,
          country: "us",
          ...(keyword && { q: keyword }),
        })
      )
    );

    const articles = responses.reduce(
      (allArticles, response) => [...allArticles, ...(response.articles || [])],
      []
    );

    const uniqueArticles = Array.from(
      new Map(articles.map(article => [article.url, article])).values()
    );

    return {
      articles: uniqueArticles,
      totalResults: uniqueArticles.length,
    };
  }

  if (publicationDate || sources?.length) {
    return newsApi.searchNews({
      ...params,
      ...(keyword && { q: keyword }),
      ...(sources?.length && {
        sources: sources.map(source => source.id).join(","),
      }),
      ...(publicationDate && {
        from: publicationDate,
        to: publicationDate,
      }),
      sortBy: "publishedAt",
    });
  }

  return newsApi.fetchNews({
    ...params,
    ...(keyword && { q: keyword }),
    country: "us",
  });
};

const fetchNewsSources = async () => {
  const response = await newsApi.fetchSources();

  return response.sources || [];
};

const useNews = filters =>
  useQuery(["news", filters], fetchNews, {
    keepPreviousData: true,
  });

export const useNewsSources = enabled =>
  useQuery("newsSources", fetchNewsSources, {
    enabled,
  });

export default useNews;
