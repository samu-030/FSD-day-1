const express = require('express')
const app = express()
const port = 3000

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to my server!')
})

// Name route
app.get('/name', (req, res) => {
  res.send('Samundishwari')
})

// Department route
app.get('/department', (req, res) => {
  res.send('B.Tech AI & DS')
})

// Favorite color route
app.get('/favcolor', (req, res) => {
  res.send('Black')
})

// Favorite food route
app.get('/favfood', (req, res) => {
  res.send('Biriyani')
})

// College route
app.get('/college', (req, res) => {
  res.send('Nandha Engineering College')
})

// Start server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})