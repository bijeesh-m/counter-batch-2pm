import  { useState, useEffect } from 'react'
import UserCard from './UserCard'

const Users = () => {

    const [users, setUsers] = useState([])
    
    const fetchUsers = () => {
        
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => {
                return res.json()
            }).then((data) => {
                setUsers(data)
                console.log(data);
                
            })
    }

    useEffect(() => {
        fetchUsers()
    },[])
    console.log(users);
    
    return (
        <div className=' h-screen bg-amber-200 p-10 '>
            <div className=' grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                {
                users.map((user)=>{
                    return(
                            <UserCard user={user} key={user.id}/>
                    )
                })
            }
            </div>
        </div>
    )
}

export default Users