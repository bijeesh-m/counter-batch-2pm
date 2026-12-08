import { useState, useEffect } from 'react'
import UserCard from './UserCard'
import axios from 'axios';

const Users = () => {

    const [users, setUsers] = useState([])


    const [formData, setFormData] = useState();

    const fetchUsers = () => {

        // fetch("https://jsonplaceholder.typicode.com/users",{method:""})
        //     .then((res) => {
        //         return res.json()
        //     }).then((data) => {
        //         setUsers(data)
        //         console.log(data);
        //     })

        axios.get("https://jsonplaceholder.typicode.com/users")
            .then((res) => {
                console.log(res.data);
                setUsers(res.data)
            })

    }

    useEffect(() => {
        fetchUsers()
    }, [])
    console.log(users);

    return (
        <div className=' h-screen bg-amber-200 p-10 '>
            <div className=' grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                {
                    users.map((user) => {
                        return (
                            <UserCard user={user} key={user.id} />
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Users