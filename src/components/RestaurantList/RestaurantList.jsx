import './RestaurantList.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
function RestaurantList(){
const navigate = useNavigate();  

const [loading, setLoading] = useState(false);
const [restaurants, setRestaurants] = useState([]);

useEffect(() => {
  async function getRestaurentCardDetails(){
        setLoading(true);
        try{
          const responseurl = await axios.get("https://jsonplaceholder.typicode.com/users");
          setRestaurants(responseurl.data);          
        }
        catch(error){
           console.log(error);
        }
        finally{
          setLoading(false);
        }          
 
    }
    getRestaurentCardDetails();
    
  }
  , [])

if(loading){
  return <h2>Loading Restaurants ....</h2>
}
   return(    
    <>
   <div className='container'>
       {restaurants.map((item) => (
          <div key={item.id} className='list-items' onClick={() => navigate(`/restaurant/${item.id}`)} >          
              <li>{item.name}</li>
              <li>{item.email}</li>
              <li>{item.phone}</li>  

        </div>
       ))}       
      </div>
    </>
   )
}
export default RestaurantList;