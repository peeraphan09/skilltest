const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const mysql = require('mysql');
const connection = require('express-myconnection');
const path = require('path');

const app = express();

app.use(express.static('public'));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
  secret: 'todo-secret',
  resave: true,
  saveUninitialized: true
}));

// MySQL connection
app.use(connection(mysql, {
  host: 'localhost',
  user: 'peeraphan',
  password: 'peeGAME0004',
  database: 'todo',
  port: 3306,
  timezone: 'utc'
}, 'single'));

const todoRoutes = require('./routes/todoRoutes');
const apiRoutes = require('./routes/apiTodoRoutes');

app.use('/', todoRoutes);
app.use('/api', apiRoutes);

app.listen(8029, () => console.log('Server running at http://localhost:8029'));
