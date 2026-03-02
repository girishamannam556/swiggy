import { useState } from 'react';
import './Profile.css';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios'; 
function Profile(){
    const navigate = useNavigate();
    const [restaurant, setRestaurant] = useState([]);

function handleLogout(){
    localStorage.removeItem('token');
    navigate('/login');
}
useEffect(() => {


    async function handleProfile(){
        const response = await axios.get('https://jsonplaceholder.typicode.com/users/1');
        setRestaurant(response.data)
    }

handleProfile();
}, []

)
    return(
        <>       
            <div className='container' >
                <p>Name: {restaurant.name}</p>
                <p>UserName: {restaurant.username}</p>
                <p>Email: {restaurant.email}</p>
                <p>Phone: {restaurant.phone}</p>
            </div>      
            
            <button onClick={handleLogout}>Logout</button>
        </>
    )


}
export default Profile;