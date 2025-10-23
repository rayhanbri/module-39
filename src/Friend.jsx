 export default function Friend ({friend}){
  console.log(friend)
  return  (
    <div className="card">
      <h4>Name : {friend.name}</h4>
    </div>
  )
}