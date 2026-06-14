import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CategoryFilter() {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState([]);
  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:4000/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  const toggleCategory = async (id) => {
    const newSelected = selected.includes(id)
      ? selected.filter((s) => s !== id)
      : [...selected, id];
    setSelected(newSelected);

    if (newSelected.length === 0) {
      setArticles([]);
      return;
    }

    // Fetch articles for all selected categories and merge
    const results = await Promise.all(
      newSelected.map((catId) =>
        fetch(`http://localhost:4000/api/categories/${catId}/articles`).then((r) => r.json())
      )
    );
    // Deduplicate by article id
    const merged = Object.values(
      results.flat().reduce((acc, a) => ({ ...acc, [a.id]: a }), {})
    );
    setArticles(merged);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Filter by Category</h2>

      {/* Category chips */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => toggleCategory(cat.id)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "2px solid #4a6fa5",
              backgroundColor: selected.includes(cat.id) ? "#4a6fa5" : "white",
              color: selected.includes(cat.id) ? "white" : "#4a6fa5",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Filtered articles */}
      {selected.length > 0 && (
        <div>
          <h3>Articles ({articles.length})</h3>
          {articles.length === 0 ? (
            <p>No articles found.</p>
          ) : (
            articles.map((article) => (
              <div
                key={article.id}
                onClick={() => navigate(`/articles/${article.id}`)}
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "12px",
                  marginBottom: "10px",
                  cursor: "pointer",
                }}
              >
                <h4 style={{ margin: 0 }}>{article.title}</h4>
                <p style={{ margin: "4px 0", color: "#666" }}>By {article.journalist}</p>
                <span style={{
                  background: "#4a6fa5",
                  color: "white",
                  padding: "2px 8px",
                  borderRadius: "10px",
                  fontSize: "12px"
                }}>
                  {article.category_name}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}