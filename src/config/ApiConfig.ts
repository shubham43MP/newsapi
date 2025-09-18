import { Source } from "../types";

type Source_Value = {
  endpoint: string;
  apiKey: string;
  page: number
};

type API_CONFIG = Record<Source, Source_Value>;
export const API_CONFIG: API_CONFIG = {
  [Source.guardian]: {
    endpoint: "https://content.guardianapis.com/search",
    apiKey: import.meta.env.VITE_GUARDIAN_API_KEY as string,
    page: 1 as number
  },
  [Source.nytime]: {
    endpoint: "https://api.nytimes.com/svc/search/v2/articlesearch.json?",
    apiKey: import.meta.env.VITE_NYT_API_KEY as string,
    page: 1 as number
  },
  [Source.newsApi]: {
    endpoint: "https://newsapi.org/v2/top-headlines?pageSize=10&language=en&",
    apiKey: import.meta.env.VITE_NEWS_API_KEY as string,
    page: 1 as number
  },
};
