import { useState } from 'react'

const Counter = () => {

    const [count, setCount] = useState(0)

    const handleIncrement = () => {
        setCount(count + 1)
    }
    const handleDecrement = () => {
        if (count > 0) {
            setCount(count - 1)
        }
    }

    const resetCounter = () => {
        setCount(0)
    }
    return (
        <div className=' bg-black h-screen text-white flex flex-col  justify-between p-[50px] items-center'>
            <button onClick={resetCounter} className=' absolute text-2xl text-white border rounded-md px-5 py-2'>
                Reset
            </button>
            <div className=' flex h-full  justify-between w-full items-center'>
                <button onClick={handleDecrement} className=' w-[70px] h-[70px] flex  items-center  justify-center  border  border-white rounded-full '>
                    <span className='w-5 bg-white h-1'></span>
                </button>

                <h1 className='text-[400px] font-sans'>{count}</h1>

                <button onClick={handleIncrement} className=' relative w-[70px] h-[70px] flex  items-center  justify-center  border  border-white rounded-full '>
                    <span className='w-5 bg-white h-1'></span>
                    <span className=' h-5 w-1 bg-white absolute'></span>
                </button>
            </div>

        </div>
    )
}

export default Counter