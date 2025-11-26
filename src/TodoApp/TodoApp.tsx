import React, { useState } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<string[]>([]);

  const addTodo = (todo: string) => {
    setTodos([...todos, todo]);
  };

  return (
    <div>
      <h3>Todo List</h3>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={todos} />
    </div>
  );
};

export default TodoApp;
