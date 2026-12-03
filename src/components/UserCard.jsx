



import React from 'react'

const UserCard = ({user}) => {
  return (
    <div className=' border p-5 flex justify-center flex-col gap-3 items-center'>
        <h1 className='  text-2xl font-bold'>
            {user.name}
        </h1>
        <p className=' font-bold text-xl italic'>{user.email}</p>
        <p className=' text-blue-700 font-semibold'>{user.phone}</p>
    </div>
  )
}

export default UserCard