import type {Todo} from './App'
import TodoItem from './TodoItem';

interface Props {
    todos: Todo[];
    setTodos: (tl: Todo[]) => void;
    filterDone: boolean;
    search: string;
}


function TodoList({todos, setTodos, filterDone, search}: Props) {
    
    function toggleTodoDone(id: string) {
        return () => {
            setTodos(todos.map((t) => t.id === id ? {...t, done: !t.done} : t))
        }
    }

    function removeTodo(id: string) {
        return () => {
            setTodos(todos.filter((t) => t.id === id ? false : true))
        }
    }
    
    return (
        <div className='todo-list'>
            {todos
            .filter((t) => !filterDone || !t.done)
            .filter((t) => t.task.toLowerCase().includes(search.trim().toLowerCase()))
            .map(({id, task, done}) => 
                (<TodoItem
                key = {id}
                task = {task}
                done = {done}
                doneCallback={toggleTodoDone(id)}
                deleteCallback={removeTodo(id)}
            />))}
        </div>
    )
}

export default TodoList