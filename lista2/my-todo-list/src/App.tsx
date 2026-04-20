import { useState } from 'react'
import './App.css'
import TodoList from './TodoList'
import TextForm from './TextForm'
import FilterBtn from './FilterBtn'


export interface Todo {
  id: string;
  task: string;
  done: boolean;
}

// const initialTodos: Todo[] = [
//   {id: crypto.randomUUID(), task: "posprzątaj", done: true},
//   {id: crypto.randomUUID(), task: "ugotuj obiad", done: false}
// ];

const initialTodos: Todo[] = []

function App() {
  const [filterDone, setFilterDone] = useState(false);
  const [search, setSearch] = useState('');
  const [todos, setTodos] = useState(initialTodos);

  const addTask = (name: string) => {
    if(name.trim().length === 0) {
      return
    }
    setTodos([
      ...todos,
      {id: crypto.randomUUID(), task: name, done: false}
    ])
  }
  
  return (
    <main>
      <div className='content'>
      <TextForm
        title={'search'}
        btnLabel={'search'}
        submitText={setSearch}
        initialInput=''
      />
      <TextForm
        title={'add a task'}
        btnLabel={'add'}
        submitText={addTask}
        initialInput=''
      />
      <FilterBtn
        filterDone={filterDone}
        setFilterDone={setFilterDone}
      />
      <TodoList
        todos={[...todos]}
        setTodos={setTodos}
        filterDone={filterDone}
        search={search}
      />
      </div>
    </main>
  )
  
}

export default App
