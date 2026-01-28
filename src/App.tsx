import React, { useState } from 'react';
import './App.css';

export default function App(): React.ReactElement {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="content">
        <h1 className="title">Counter</h1>
        
        <div className="counter-display">{count}</div>
        
        <div className="button-group">
          <button 
            className="btn btn-minus" 
            onClick={() => setCount(count - 1)}
          >
            −
          </button>
          <button 
            className="btn btn-reset" 
            onClick={() => setCount(0)}
          >
            ↻
          </button>
          <button 
            className="btn btn-plus" 
            onClick={() => setCount(count + 1)}
          >
            +
          </button>
        </div>
        
        <p className="hint">Press + to count up, − to count down.</p>
      </div>
    </div>
  );
}
