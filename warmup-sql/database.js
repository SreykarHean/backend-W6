//Exercise 2
import Database from "better-sqlite3"

// Open (or create) the SQLite file. Fill in the file name:
const db = new Database('my_database.db')

// Create the table once — only if it does not exist yet
db.exec(`
  CREATE TABLE IF NOT exists articles (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    title      TEXT NOT NULL,
    content    TEXT,
    journalist VARCHAR(100),
    category   VARCHAR(50)
  )
`)

const count = db.prepare('SELECT COUNT(*) AS n FROM articles').get().n
if (count === 0) {
  db.prepare(
    'INSERT INTO articles (title, content, journalist, category) VALUES (?, ?, ?, ?)'
  ).run('Future of AI', 'AI is rapidly evolving...', 'Ronan', 'Tech')
}


export default db          // share the connection with the rest of the app