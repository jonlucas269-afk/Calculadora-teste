import { useState } from 'react'

function App() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)
  const [memory, setMemory] = useState(0)
  const [history, setHistory] = useState([])

  const inputDigit = (digit) => {
    if (waitingForOperand) {
      setDisplay(String(digit))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? String(digit) : display + digit)
    }
  }

  const inputDot = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
      setHistory(prev => [...prev, `${currentValue} ${operation} ${inputValue} = ${newValue}`])
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '*':
        return firstValue * secondValue
      case '/':
        return firstValue / secondValue
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  const memoryAdd = () => {
    setMemory(memory + parseFloat(display))
  }

  const memorySubtract = () => {
    setMemory(memory - parseFloat(display))
  }

  const memoryRecall = () => {
    setDisplay(String(memory))
    setWaitingForOperand(true)
  }

  const memoryClear = () => {
    setMemory(0)
  }

  const sqrt = () => {
    const value = parseFloat(display)
    if (value >= 0) {
      setDisplay(String(Math.sqrt(value)))
      setHistory(prev => [...prev, `√${value} = ${Math.sqrt(value)}`])
    }
  }

  const power = () => {
    const value = parseFloat(display)
    setDisplay(String(value * value))
    setHistory(prev => [...prev, `${value}² = ${value * value}`])
  }

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        <button className="button" onClick={clear}>C</button>
        <button className="button" onClick={memoryClear}>MC</button>
        <button className="button" onClick={memoryRecall}>MR</button>
        <button className="button" onClick={memoryAdd}>M+</button>
        <button className="button" onClick={memorySubtract}>M-</button>
        <button className="button" onClick={sqrt}>√</button>
        <button className="button" onClick={power}>x²</button>
        <button className="button operation" onClick={() => performOperation('/')}>/</button>
        <button className="button" onClick={() => inputDigit(7)}>7</button>
        <button className="button" onClick={() => inputDigit(8)}>8</button>
        <button className="button" onClick={() => inputDigit(9)}>9</button>
        <button className="button operation" onClick={() => performOperation('*')}>*</button>
        <button className="button" onClick={() => inputDigit(4)}>4</button>
        <button className="button" onClick={() => inputDigit(5)}>5</button>
        <button className="button" onClick={() => inputDigit(6)}>6</button>
        <button className="button operation" onClick={() => performOperation('-')}>-</button>
        <button className="button" onClick={() => inputDigit(1)}>1</button>
        <button className="button" onClick={() => inputDigit(2)}>2</button>
        <button className="button" onClick={() => inputDigit(3)}>3</button>
        <button className="button operation" onClick={() => performOperation('+')}>+</button>
        <button className="button" onClick={() => inputDigit(0)}>0</button>
        <button className="button" onClick={inputDot}>.</button>
        <button className="button equals" onClick={() => performOperation('=')}>=</button>
      </div>
      <div className="history">
        <h3>Histórico</h3>
        <ul>
          {history.slice(-5).map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
