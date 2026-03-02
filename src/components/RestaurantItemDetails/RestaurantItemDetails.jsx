import "./RestaurantItemDetails.css";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
function RestaurantItemDetails() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getEachItemDetails() {
      setLoading(true);
      try {
        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${id}`,
        );
        setRestaurant(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    getEachItemDetails();
  }, [id]);
if (loading) return <h2>Loading...</h2>;
if (!restaurant) return <h2>No Data Found</h2>;

  return (
    <>
      <p>Welcome RestaurantItemDetails</p>      
        <div>         
          <li>{restaurant.name}</li> 
          <li>{restaurant.username}</li>
          <li>{restaurant.email}</li>
          <li>{restaurant.address?.city}</li>
          <li>{restaurant.phone}</li>
          <li>{restaurant.website}</li>
          <li>{restaurant.company?.name}</li>
        </div>      
    </>
  );
}
export default RestaurantItemDetails;
