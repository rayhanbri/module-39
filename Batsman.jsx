import { useState } from "react"


export  default function Batsman  (){
  const[run,setRun] = useState(0)
  const[sixes,setSixes]=useState(0);

 const  handleSingle =()=>{
  const updateRun = run+1;
  setRun(updateRun)

 }
 const  handleFour =()=>{
  const updateRun = run+4;
  setRun(updateRun)

 }
 const  handleSix =()=>{
  const updateRun = run+6;
  const  updateSixes=sixes+1;
  setSixes(updateSixes);
  setRun(updateRun);

 }

  return (
    <div >
      
      <h1>Batsman</h1>
      <p> <small>Sixer:{sixes}</small> </p>
      {
        run>=50 && <h3>bat dekha</h3>
      }
      <h2>Score:{run}</h2>
      <button onClick={handleSingle}> Single</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}> six</button>
    </div>
  )
}