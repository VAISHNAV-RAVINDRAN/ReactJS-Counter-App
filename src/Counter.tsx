import React, { useState, useEffect } from 'react';
import './Counter.css';

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 500);
    return () => clearTimeout(timer);
  }, [count]);

  const increment = (): void => {
    setCount(count + 1);
  };

  const decrement = (): void => {
    setCount(count - 1);
  };

  const reset = (): void => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h1 className="title">Counter App</h1>
      
      <div className="counter-display">
        <p className={`counter-value ${isAnimating ? 'scale-animate' : ''}`}>{count}</p>
      </div>

      <div className="button-group">
        <button onClick={decrement} className="btn btn-decrement">
          Decrement
        </button>
        <button onClick={reset} className="btn btn-reset">
          Reset
        </button>
        <button onClick={increment} className="btn btn-increment">
          Increment
        </button>
      </div>
    </div>
  );
};

export default Counter;
