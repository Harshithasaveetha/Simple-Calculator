
import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const calculate = () => {
    try {
      const answer = eval(input);
      setResult(answer);
    } catch {
      setResult('Error');
    }
  };

  const handleClick = (btn) => {
    if (btn === 'C') {
      setInput('');
      setResult('');
    } else if (btn === '=') {
      calculate();
    } else {
      setInput(input + btn);
      setResult('');
    }
  };

  return (
    <div className="calculator">
      <h2>Calculator</h2>

      <div className="output">
        <p>{input || '0'}</p>
        <h3>{result !== '' ? '= ' + result : ''}</h3>
      </div>

      <div className="buttons">
        {['7', '8', '9', '/',
          '4', '5', '6', '*',
          '1', '2', '3', '-',
          'C', '0', '=', '+'].map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
