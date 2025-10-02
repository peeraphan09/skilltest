document.addEventListener('DOMContentLoaded', () => {

  async function loadTodos() {
    const res = await fetch('/api/todos');
    const todos = await res.json();
    const tbody = document.querySelector('#todo-table tbody');
    if(!tbody) return;
    tbody.innerHTML = '';
    todos.forEach(todo => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${todo.title}</td>
        <td>${todo.completed 
          ? '<i class="bi bi-check-circle-fill text-success"></i>'
          : '<i class="bi bi-x-circle-fill text-danger"></i>'
        }</td>
        <td>
          <a href="/todos/edit/${todo.id}" class="btn btn-warning btn-sm">แก้ไข</a>
          <button class="btn btn-danger btn-sm" onclick="deleteTodo(${todo.id},'${todo.title}')">ลบ</button>
        </td>`;
      tbody.appendChild(tr);
    });
  }

  window.deleteTodo = async (id, title) => {
    if(confirm(`แน่ใจจะลบ "${title}" หรือไม่?`)){
      await fetch(`/api/todos/${id}`, {method:'DELETE'});
      showPopup('ลบ Todo สำเร็จ!','danger');
      setTimeout(()=> loadTodos(), 500);
    }
  }

  const addForm = document.querySelector('#add-form');
  if(addForm){
    addForm.addEventListener('submit', async e => {
      e.preventDefault();
      const title = addForm.title.value;
      await fetch('/api/todos', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({title})});
      showPopup('เพิ่ม Todo สำเร็จ!');
      addForm.reset();
      setTimeout(()=> window.location.href='/todos', 500);
    });
  }

  const editForm = document.querySelector('#edit-form');
  if(editForm){
    editForm.addEventListener('submit', async e => {
      e.preventDefault();
      const title = editForm.title.value;
      const completed = editForm.completed.checked;
      const id = window.location.pathname.split('/').pop();
      await fetch(`/api/todos/${id}`, {method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify({title,completed})});
      showPopup('อัปเดต Todo สำเร็จ!');
      setTimeout(()=> window.location.href='/todos', 500);
    });
  }

  window.showPopup = (msg,type='success') => {
    const popup = document.createElement('div');
    popup.className = `popup-block ${type}`;
    popup.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i>${msg}`;
    document.body.appendChild(popup);
    setTimeout(()=> popup.remove(),2000);
  }

  loadTodos();
});
