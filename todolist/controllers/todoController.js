
exports.listTodosPage = (req, res) => {
    res.render('todo/list');
};

exports.addTodoPage = (req, res) => {
    res.render('todo/add');
};

exports.editTodoPage = (req, res) => {
    const id = req.params.id;
    req.getConnection((err, conn) => {
        if(err) return res.send('DB connection error');
        conn.query('SELECT * FROM todos WHERE id = ?', [id], (err, results) => {
            if(err) return res.send('DB query error');
            if(!results[0]) return res.send('Todo not found');
            res.render('todo/edit', { todo: results[0] });
        });
    });
};

exports.apiListTodos = (req, res) => {
    req.getConnection((err, conn) => {
        if(err) return res.status(500).json({error:'DB error'});
        conn.query('SELECT * FROM todos ORDER BY id DESC', (err, results) => {
            if(err) return res.status(500).json({error:'DB error'});
            res.json(results);
        });
    });
};

exports.apiAddTodo = (req, res) => {
    const { title } = req.body;
    const todo = { title, completed: 0 };
    req.getConnection((err, conn) => {
        if(err) return res.status(500).json({error:'DB error'});
        conn.query('INSERT INTO todos SET ?', todo, (err, result) => {
            if(err) return res.status(500).json({error:'DB error'});
            res.json({message:'เพิ่ม Todo สำเร็จ!', id: result.insertId});
        });
    });
};

exports.apiUpdateTodo = (req, res) => {
    const id = req.params.id;
    const { title, completed } = req.body;
    req.getConnection((err, conn) => {
        if(err) return res.status(500).json({error:'DB error'});
        conn.query('UPDATE todos SET title=?, completed=? WHERE id=?', [title, completed?1:0, id], (err) => {
            if(err) return res.status(500).json({error:'DB error'});
            res.json({message:'อัปเดต Todo สำเร็จ!'});
        });
    });
};

exports.apiDeleteTodo = (req, res) => {
    const id = req.params.id;
    req.getConnection((err, conn) => {
        if(err) return res.status(500).json({error:'DB error'});
        conn.query('DELETE FROM todos WHERE id=?', [id], (err) => {
            if(err) return res.status(500).json({error:'DB error'});
            res.json({message:'ลบ Todo สำเร็จ!'});
        });
    });
};
