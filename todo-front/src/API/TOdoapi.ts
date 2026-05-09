import axios from 'axios';
import { Todo } from '../Interface/Todo'

const BASE_URL = 'http://localhost:8080/api/todos';


//전체 조회
export const getTodos = () =>
    axios.get<Todo[]>(BASE_URL);

//  추가
export const createTodo = (title: string) =>
    axios.post<Todo>(BASE_URL, { title, completed: false });


// 삭제
export const deleteTodo = (id: number) =>
    axios.delete(`${BASE_URL}/${id}`);

// 수정
export const updateTodo = (id: number, todo: Todo) => 
    axios.put<Todo>(`${BASE_URL}/${id}`, todo);
