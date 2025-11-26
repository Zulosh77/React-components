import React, { useState } from 'react';

const LivePreview: React.FC = () => {
  const [text, setText] = useState('');

  return (
    <div>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Type something..."
      />
      <p>You typed: {text || "nothing yet..."}</p>
    </div>
  );
}

export default LivePreview;
