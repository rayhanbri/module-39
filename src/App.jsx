
import Batsman from '../Batsman'
import './App.css'
import Counter from './Counter'

function App() {
  function handleClick1(){
    alert("click 1")
  }
  const handleClick3=()=>alert('click 3')

  const handle5=(num)=> {
    const newNumber = num + 1;
    alert(newNumber);
  }


  
  return (
    <>

      <h1>Vite + React</h1>

      <button onClick={handleClick1} >Click 1 </button>


     <button onClick={function handleClick2(){alert('Click 2')}}> Click 2</button>

     <button onClick={handleClick3}>Click 3</button>
      
     <button onClick={()=>alert('click 4')}>Click 4</button>

     <button onClick={handle5}>Click 5</button>
     

     {/* ----------------------------
      */}

      <Counter></Counter>

      <Batsman></Batsman>

     
    </>
  )
}

export default App
