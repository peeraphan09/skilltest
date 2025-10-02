const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/todoController');

router.get('/', ctrl.listTodosPage);
router.get('/todos', ctrl.listTodosPage);
router.get('/todos/add', ctrl.addTodoPage);
router.get('/todos/edit/:id', ctrl.editTodoPage);

module.exports = router;
