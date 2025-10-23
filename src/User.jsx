import { use } from "react"

export default function Users({fetchUser}){

  const users=use(fetchUser)

  // console.log(users);
  return(
    <div className="user">
      <h1>User:{users.length}</h1>
    </div>
  )
}