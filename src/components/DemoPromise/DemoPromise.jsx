import './DemoPromise.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function DemoPromise(){
    const [status, setStatus] = useState('');
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    async function handleButtonOne(){
        setStatus("PENDING");
        setError(null);
        setData(null);
        try{
            const responseOne = await axios.get("https://jsonplaceholder.typicode.com/posts/1");
            setData(responseOne.data);
            setStatus("SUCCESS");
        }
        catch(error){
            setError(error.message);
            setStatus('FAILURE');
            console.log(error);
       } 
    }

    async function handleButtonTwo(){
        setStatus("PENDING");
        setData(null);
        setError(null);
        try{
            const responseTwo = await axios.get("https://this-url-does-not-exist.xyz/api");
            setStatus("SUCCESS");
            setData(responseTwo.data);

        }
        catch(error){
            setStatus('FAILURE');
            setError(error.message);
            console.log(error);

        }       
      
    }
    function handlePromise(){
        setStatus('PENDING');
        setError(null);
        setData(null);
        new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve('Slow Promise Resolved After 3 Seconds');
              
            }, 3000);
        })
        .then((result) => {
            setStatus('SUCCESS');
            setData(result);
        })
        .catch((error) => {
            setStatus('FAILURE');
            setError(error.message);
        });
    }


    return(
        <>
        <div className='container'>
          <h2>Promise State Demo</h2>
          <button onClick={handleButtonOne}>Fetch Valid Data</button>
          <button onClick={handleButtonTwo}>Fetch Invalid URL</button>
          <button onClick={handlePromise}>Slow Promise</button>
          <p>{status}</p>
          {status === "PENDING" && <p>Loading ...</p>}
          {status === "SUCCESS" && (
                <div>
                    <h4>Data:</h4>
                    {typeof data === "object" ? (
                        <ul>
                            <li>User ID: {data.userId}</li>
                            <li>ID: {data.id}</li>
                            <li>Title: {data.title}</li>
                            <li>Body: {data.body}</li>
                        </ul>
                    ) : (
                        <p>{data}</p>
                    )}

                </div>
            )}
          {status === 'FAILURE'&& <p>{error}</p>}
        </div>  

        </>
    )

}
export default DemoPromise;