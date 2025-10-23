// import { use } from "react";
// import Friend from "./Friend";

import { use } from "react"
import Friend from "./Friend";


// export default function Friends({friendPromise}){
  
//   const  friends =use(friendPromise)


//      return(
//       <div className="user">
//         <h2>Friends:{friends.length}</h2>
//         {
//           friends.map(friend => <Friend friend={friend}> </Friend>)

//         }
//       </div>
//      )
// }





export default function  Friends ({friendPromise}){
  const  friends = use(friendPromise);
  return(
    <div className="user">
      <h1>Friends:{friends.length}</h1>
      {
        friends.map(friend => <Friend friend={friend}> </Friend>)

      }
    </div>
  )
}