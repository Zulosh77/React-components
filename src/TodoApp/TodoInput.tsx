import React, { useState } from 'react';

interface TodoInputProps {
  onAdd: (todo: string) => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim() !== '') {
      onAdd(input);
      setInput('');
    }
  };

  return (
    <div>
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Enter a todo"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default TodoInput;
