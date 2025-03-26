import { useState } from "react"


export default  function Counter(){

   const [count,setCount]= useState(0);
    
  const handleAdd =()=>{
  //  setCount(50);
  const newCount = count + 1 ;
  setCount(newCount)
  }

  const  counterstyle  ={
    border: '2px solid blue'
  }
    
  return(
    <div style={counterstyle}>
      <h3>Count:{count}</h3>
     <button onClick={handleAdd} >Add</button>

    </div>
  )
}