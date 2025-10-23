
import Batsman from './Batsman'
import './App.css'
import Counter from './Counter'
import Users from './User'
import { Suspense } from 'react'
import Friends from './Friends'
import Players from './Players'


// const fetchUser =  fetch('https://jsonplaceholder.typicode.com/users')
// .then (res => res.json())


// const  fectchFriends = async()=>{
//   const  res  =await fetch('https://jsonplaceholder.typicode.com/users')
//   return res.json()
// }


const fectchFriends =async()=>{
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json()
}
  

function App() {
const friendPromise = fectchFriends();

  const  handleClick1 = () =>{
    alert('click 1 ')
  }
  
 
  const handleClick3=()=>alert('click 3')

  const handle5=(num)=> {
    const newNumber = num + 1;
    alert(newNumber);
  }


  
  return (
    <>

      <h1>Vite + React</h1>

     <button onClick={handleClick1}>Click 1</button>


    <button onClick={function handleClick2(){alert ('click')}}>Click  2</button>

     <button onClick={handleClick3}>Click 3</button>
      
     <button onClick={()=>alert('click 4')}>Click 4</button>

     {/* why we wrap it with array function , pitfall, */}

     <button onClick={()=>handle5(5)}>Click 5</button>
     

     {/* ----------------------------
      */}

      <Counter></Counter>

      <Batsman></Batsman>

      {/* -----------------------
       */}

        {/* what is fallback  */}
      {/* <Suspense fallback={<h1 className='user'>loading ....</h1>}>
        <Users fetchUser = {fetchUser}></Users>
      </Suspense> */}

      {/* const friendPromise = fectchFriends() */}

      

      <Suspense fallback={<h2>friends are coming  for treat</h2>}>
      <Friends friendPromise={friendPromise}></Friends>
      </Suspense>


      <Players></Players>

     
    </>
  )
}

export default App
