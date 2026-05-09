import { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodo, updateTodo } from './API/TOdoapi';
import { Todo } from './Interface/Todo';
import './App.css';

function App() {
  const [ todos, setTodos ] = useState<Todo[]>([]);
  const [ title, setTitle ] = useState('');

  useEffect(() => {
    getTodos().then(res => setTodos(res.data));
  }, []);


const handleAdd = async () =>{
  if (!title.trim()) return;
  const res = await createTodo(title);
  setTodos([...todos, res.data]);
  setTitle(''); 
}
const handleDelete = async (id: number) =>{
    await deleteTodo(id);
    setTodos(todos.filter(todo => todo.id !== id));
};
const handleCompleted = async (todo: Todo) => {
  const res = await updateTodo(todo.id, {
    ...todo, 
    completed: !todo.completed
  });
  setTodos(todos.map(t => t.id === todo.id ? res.data : t));

}
const handleEditStart = async (todo: Todo) => {
  setEditId(todo.id);
  setEditTitle(todo.title);
}
const handleEditSave = async (todo: Todo) => {
  const res = await updateTodo(todo.id, {
    ...todo,
    title: editTitle
  });
  setTodos(todos.map(t => t.id === todo.id ? res.data : t));
  setEditId(null);
  setEditTitle('');
}
const handleEditCancel = () => {
  setEditId(null);
  setEditTitle('');
}

const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
const filteredTools = todos.filter(todo => {
  if(filter === 'active') return !todo.completed;
  if(filter === 'completed') return todo.completed;
  return true;
})
const [editId, setEditId] = useState<number | null> (null);
const [editTitle, setEditTitle] = useState('');



  return (
    <div>
      <h1>TodoList</h1>
      <div className="filter-box">
        <button 
          className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('all')}>전체
        </button>
         <button 
          className={filter === 'active' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('active')}>미완료
        </button>
         <button 
          className={filter === 'completed' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('completed')}>완료
        </button>
      </div>
      <div className="input-box">
        <input 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="할일 입력"
      />
      <button onClick={handleAdd}>추가</button>        
      </div>
    
      <ul>
        {filteredTools.map(todo => (
          <li key={todo.id} className= {todo.completed ? 'completed' : ''}>
            <input type="checkbox"
            checked={todo.completed}
            onChange={() => handleCompleted(todo)}
          />
          {editId === todo.id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <button className="save-btn" onClick={() => handleEditSave(todo)}>저장</button>
              <button className="cancel-btn" onClick={() => handleEditCancel()}>취소</button>              
            </>
          ) : (
            <>
          <span style={{ textDecoration: todo.completed ? 'line-through' : 'none'}}>
            {todo.createAt ? new Date(todo.createAt).toLocaleDateString() : ''} | {todo.title}
          </span>
            <button className="edit-btn" onClick={() => handleEditStart(todo)}>수정</button>
            <button onClick={()=> handleDelete(todo.id)}>삭제</button>
            </>
          )}
          </li>
        ))}  
      </ul>      
    </div>
  )
}
export default App;