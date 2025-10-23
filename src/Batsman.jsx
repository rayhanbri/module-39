import { useState } from "react"



export  default function Batsman  (){
  const  [run,setRun] = useState(0);
  const [sixes,setSixes] = useState(0);

  const handleSingle = () =>{
    const newRun = run + 1;
    setRun(newRun);
  }

  const handleFour = () =>{
    const newRun = run + 4;
    setRun(newRun)
  }


  const handleSix = () =>{
    const newRun = run + 6;
    const newSixes = sixes + 1;
    setRun(newRun)
    setSixes(newSixes);
  }

 

  return (
    <div>
      <h1>Batsman</h1>
      <p><small>sixes:{sixes}</small></p>
      <h2>Score:{run}</h2>
      {
        run>= 50 && <h3>bat dekha bhai</h3>
      }
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Sixes</button>
    </div>
   
  )
}



// fetch('https://jsonplaceholder.typicode.com/users')
// .then (res => res.json())
// .then(data => console.log(data))


// const loadData = async() =>{
//   const  res = await fetch('https://jsonplaceholder.typicode.com/users')
//   const data = res.json()
//   console.log(data)
// }

// loadData()