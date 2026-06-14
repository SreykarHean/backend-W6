import db from './database.js'

// getAll() — fetch all articles
export function getAll() {
    return db.prepare('select * from articles').all()
}

// getById(id) — fetch one article
export function getById(id) {
    return db.prepare('select * from articles where id = ?').get(id)
}

// create(article) — insert and return the new row
export function create(a) {
    const info = db.prepare(
        'insert into articles (title, content, journalist, category) values (?, ?, ?, ?)'
    ).run(a.title, a.content, a.journalist, a.category)
    return getById(info.lastInsertRowid)
}

//update(id, article) - returns how many rows changed
export function update(id, a) {
    return db.prepare(
        'update articles set title = ?, content = ?, journalist = ?, category = ? where id = ?'
    ).run(a.title, a.content, a.journalist, a.category, id).changes
}

//remove(id) - delete and return how many rows changed
export function remove(id) {
    return db.prepare('delete from articles where id = ?').run(id).changes
}
