import express from 'express'   //Exercise 1
import db from './database.js'  //Exercise 2
import * as repo from './articleRepository.js'

const app = express()
app.use(express.json())


app.get('/', (req, res) => res.send('SQL warmup API running'))
/*
//Exercise 3

// GET /articles  →  list every article
app.get('/articles', (req, res) => {
  const articles = db.prepare('SELECT * FROM articles').all();   // .all() = every row
  res.json(articles);                                        // send as JSON
});
*/

/*
//Exercise 4

// GET /articles/:id  →  one article
app.get('/articles/:id', (req, res) => {
    const {id} = req.params       // read the route param

// The ? is a placeholder — never glue values into the SQL string
    const article = db.prepare('Select * from articles where id=?').get(id)

    if (!article) return res.status(404).json({ error: 'Not found' })
        res.json(article)
})

/*Reflect: Why use a ? placeholder instead of building the string with ` ... ${id}`?
Using ? prevents SQL injection. example when sending get url with http://localhost:5000/articles/1=1 it will give 404 error.
unless the request is exactly http://localhost:5000/articles/1 this is get the json data that had been stored.
Otherwise, if we use ${id} it will return the json file as always even it's //localhost:5000/articles/1 or 1=1 it won't return the 404
In short: ? keeps user input as data, while ${id} lets user input become code.
*/

/*
//Exercise 5

// POST /articles  →  create a new article
app.post('/articles', (req, res) => {
    const { title, content, journalist, category } = req.body

    const info = db.prepare(
        'insert into articles (title, content, journalist, category) values (?, ?, ?, ?)'
    ).run(title, content, journalist, category)

    // Read the row back using the id SQLite just generated
    const created = db.prepare('select * from articles where id = ?').get(info.lastInsertRowid)
    res.status(201).json(created)
})

*/

/*
//Exercise 6

// PUT /articles/:id  →  update an existing article
app.put('/articles/:id', (req, res) => {
    const {id} = req.params
    const {title, content, journalist, category} = req.body

    const info = db.prepare(
        'update articles set title = ?, content = ?, journalist = ?, category = ? where id = ?'
    ).run (title, content, journalist, category, id)

    if (info.changes === 0) return res.status(404).json({ error: 'Not found'})
    res.json({ id: Number(id), title, content, journalist, category })
})
*/

/*
//Exercise 7

// DELETE /articles/:id  →  remove an article
app.delete('/articles/:id', (req, res) => {
    const {id} = req.params

    const info = db.prepare('delete from articles where id = ?').run(id)

    if(info.changes === 0) return res.status(404).json({ error: 'Not found' })
    res.status(204).end()
})
*/

//Exercise 8

app.get('/articles', (req, res) => res.json(repo.getAll()))

app.get('/articles/:id', (req, res) => {
    const article = repo.getById(req.params.id)
    return article ? res.json(article) : res.status(404).json({ error: 'Not found' })
})

app.post('/articles', (req, res) => res.status(201).json(repo.create(req.body)))

app.put('/articles/:id', (req, res) => 
    repo.update(req.params.id, req.body)
        ? res.json({ id: Number(req.params.id), ...req.body })
        : res.status(404).json({ error: 'Not found' })
        )
app.delete('/articles/:id', (req, res) => 
repo.remove(req.params.id) ? res.status(204).end() : res.status(404).json({ error: 'Not found' }))

app.listen(5000, () => console.log('Server on http://localhost:5000'))

