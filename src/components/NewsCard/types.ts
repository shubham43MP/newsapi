import { Source } from "../../types";

type NewsCardProps = {
  title: string;
  date: Date;
  author?: string;
  source: string;
  category: string;
  url: string
  Sourcekey: Source
}

export default NewsCardProps;
