import { useState,useEffect } from "react";
import './Users.css'

function Users(){
    const[users,setUsers] = useState([]);
    const[search,setSearch] = useState("");

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=> response.json())
        .then((data)=> setUsers(data))
        .catch((err)=> console.log("Error:",err))

    },[])
    const filteredUsers = users.filter((user)=>
    user.username.toLowerCase().includes(search.toLocaleLowerCase()))

    return(
        <div>
            <h1>Users List</h1>
            <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search users..." />
            {filteredUsers.length === 0 ? (
                <p>Not Found...</p>

            ):(
                <ul>
                    {filteredUsers.map((user)=> (
                        <li key={user.id} >{user.username}</li>
                    ))}
                </ul>
            )}
        </div>
    )

}
export default Users;