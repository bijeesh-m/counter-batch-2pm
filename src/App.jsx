
import Products from './components/Products'
import { Route, Routes } from 'react-router-dom'
import Users from './components/Users'
import Login from './pages/Login'

const App = () => {
  return (
    <div>

      <Routes>
        <Route path='/home' element={<Products />} />
        <Route path='/products' element={<Products />} />
        <Route path='/products' element={<Products />} />
        <Route path='/users' element={<Users />} />
        <Route path='/login' element={<Login />} />
      </Routes>
      {/* <Counter/> */}
      {/* <Users/> */}
      {/* <Products/> */}
    </div>
  )
}

export default App