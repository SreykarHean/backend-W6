import { pool } from '../utils/database.js';

// Get all articles
export async function getArticles() {
  const [rows] = await pool.query('SELECT * FROM articles');
  return rows;
}

// Get one article by ID
export async function getArticleById(id) {
  const [rows] = await pool.query('SELECT * FROM articles WHERE id = ?', [id]);
  return rows[0];
}

// Create a new article
export async function createArticle(article) {
  const [result] = await pool.query(
    'INSERT INTO articles (title, content, journalist, category) VALUES (?, ?, ?, ?)',
    [article.title, article.content, article.journalist, article.category]
  );
  return getArticleById(result.insertId);
}

// Update an article by ID
export async function updateArticle(id, updatedData) {
  await pool.query(
    'UPDATE articles SET title = ?, content = ?, journalist = ?, category = ? WHERE id = ?',
    [updatedData.title, updatedData.content, updatedData.journalist, updatedData.category, id]
  );
  return getArticleById(id);
}

// Delete an article by ID
export async function deleteArticle(id) {
  await pool.query('DELETE FROM articles WHERE id = ?', [id]);
}

// Get one article with journalist name joined
export async function getArticleWithJournalist(id) {
  const [rows] = await pool.query(
    `SELECT articles.*, journalists.name AS journalist_name, journalists.email AS journalist_email, journalists.bio AS journalist_bio
     FROM articles
     JOIN journalists ON articles.journalist_id = journalists.id
     WHERE articles.id = ?`,
    [id]
  );
  return rows[0];
}

// Get all articles by a specific journalist
export async function getArticlesByJournalist(journalistId) {
  const [rows] = await pool.query(
    `SELECT articles.*, journalists.name AS journalist_name
     FROM articles
     JOIN journalists ON articles.journalist_id = journalists.id
     WHERE journalists.id = ?`,
    [journalistId]
  );
  return rows;
}

// Get all categories
export async function getCategories() {
  const [rows] = await pool.query('SELECT * FROM category');
  return rows;
}

// Get all articles filtered by category ID
export async function getArticlesByCategory(categoryId) {
  const [rows] = await pool.query(
    `SELECT articles.*, category.name AS category_name
     FROM articles
     JOIN article_category ON articles.id = article_category.article_id
     JOIN category ON article_category.category_id = category.id
     WHERE category.id = ?`,
    [categoryId]
  );
  return rows;
}