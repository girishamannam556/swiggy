import './Home.css'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import RestaurantItemDetails from '../RestaurantItemDetails/RestaurantItemDetails';
function Home(){
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState([]);

  async function handleLogout(){
    localStorage.removeItem('token'); 
    navigate('/login');     
  }
  function handleRestaurantList(){
    navigate('/restaurant-list'); 
  }

  return(
    <>
    <div className='container'>
      <button onClick={handleLogout}>Logout</button>
      <button onClick={handleRestaurantList}>Restaurant List</button>
       </div>
    </>
  )
}
export default Home;