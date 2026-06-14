import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getArticlesByJournalist } from "../services/api";

export default function JournalistPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const data = await getArticlesByJournalist(id);
      setArticles(data);
    } catch (err) {
      setError("Failed to fetch articles.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Articles by {articles[0]?.journalist_name ?? "Journalist"}</h2>
      {articles.length === 0 ? (
        <p>No articles found.</p>
      ) : (
        articles.map((article) => (
          <div
            key={article.id}
            style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0", borderRadius: "8px", cursor: "pointer" }}
            onClick={() => navigate(`/articles/${article.id}`)}
          >
            <h3>{article.title}</h3>
            <p>{article.content}</p>
            <small>Category: {article.category}</small>
          </div>
        ))
      )}
    </div>
  );
}