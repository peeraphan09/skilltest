const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/todoController');

router.get('/todos', ctrl.apiListTodos);
router.post('/todos', ctrl.apiAddTodo);
router.put('/todos/:id', ctrl.apiUpdateTodo);
router.delete('/todos/:id', ctrl.apiDeleteTodo);

module.exports = router;
