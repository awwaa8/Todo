import { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodo }from './API/TOdoapi';
import { Todo } from './Interface/Todo';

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

  return (
    <div>
      <h1>TodoList</h1>
      
      <input 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="할일 입력"
      />
      <button onClick={handleAdd}>추가</button>
    
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.title}
            <button onClick={()=> handleDelete(todo.id)}>삭제</button>
          </li>
        ))}  
      </ul>      
    </div>
  )
}
export default App;