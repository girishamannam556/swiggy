import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login/Login';
import RestaurantList from './components/RestaurantList/RestaurantList';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Home from './components/Home/Home';
import DemoPromise from './components/DemoPromise/DemoPromise';
import RestaurantItemDetails from './components/RestaurantItemDetails/RestaurantItemDetails';
import Profile from './components/Profile/Profile';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/home' element={<ProtectedRoute><Home/></ProtectedRoute>}></Route>
        <Route path='/demo-promise' element={<ProtectedRoute><DemoPromise/></ProtectedRoute>}></Route>
        <Route path='/restaurant-list' element={<ProtectedRoute><RestaurantList/></ProtectedRoute>}></Route>
        <Route path='/restaurant/:id' element={<ProtectedRoute><RestaurantItemDetails/></ProtectedRoute>}></Route>
        <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>}></Route>
      </Routes>     
     </BrowserRouter>
      
    </>
  )
}

export default App
