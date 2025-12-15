import countStore from "./store"
import './App.css'

function App() {
  const count = countStore(store => store.count);
  const incrementCount = countStore(s => s.incrementCount);
  const decrementCount = countStore(s => s.decrementCount);
  const PlusFife = countStore(s => s.PlusFife);
  const minusFive = countStore(s => s.minusFive);
  const reset = countStore(s => s.reset);
  return (
    <>
  <h1>{count}</h1>
  <button onClick={()=>{
    incrementCount()
  }}>+</button>

  <button onClick={()=>{
    decrementCount()
  }}>-</button>
  <button onClick={()=>{
    reset()
  }}>reset</button>
  <button onClick={() =>{
    PlusFife()
  }}>+5</button>
  <button onClick={() =>{
    minusFive()
  }}>-5</button>
    </>
  )
}

export default App
