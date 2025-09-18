import NewsCard from "../../components/NewsCard";
import { Box, CircularProgress, Container } from "@mui/material";
import useNewsController from "./useNewsController";
import NewsPageHeader from "./NewsHeader";
import styles from "./styles";

const NewsAggregator: React.FC = () => {
  const { filters, setFilters, onApplyFilters, news, loading } = useNewsController();

  return (
    <Box sx={styles.root}>
      <NewsPageHeader filters={filters} setFilters={setFilters} onApplyFilters={onApplyFilters} />
      <Container maxWidth="false" sx={styles.newsContainer}>
        <Box sx={styles.newsList}>
          {news?.map((newsItem) => (
            <Box key={newsItem?.title} sx={styles.newsCard}>
              <NewsCard {...newsItem} />
            </Box>
          ))}
        </Box>
        {loading && (
          <Box sx={styles.newsLoader}>
            <CircularProgress color="secondary" />
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default NewsAggregator;
