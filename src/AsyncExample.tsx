import React, { useState, useEffect } from 'react'
import axios from 'axios';
const AsyncExample : React.FC= () => {
    // We will create 3 state 
    // 1 - loading state
    // 2 - success/ data
    // 3 - error state 
    // To save the state from API call or data loading

    // Loading ------  2) success or error

    const [loading, setLoading] = useState<boolean>(false);
    const [data,setData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const fetchData = async () => {
        // normally for async- await we will put it inside a try - catch

        setLoading(true);
        try {
            const response = await axios.get("https://dummyjson.com/products/1");
            // save the data received from API inside data state
            setData(response.data)

        }
        catch (error){
            setError('Failed to fetch data')
        }
        finally {
            setLoading(false);
        }
    }

    // useEffect -> is the hook in React that will be executed when there is a change in our state
    // [] => when the component finish loaded

    useEffect(()=>{
// retrieve the data after the component is loaded
        fetchData();
        

// [] => when the component finish loaded
    },[]);

    
       if (loading) return <div>Loading...</div>;
       if (error) return <div>{error}</div>;

  return (
 // everything is ok , show the data
    <div>
        <h1>Data:</h1>
        <p>{JSON.stringify(data)}</p>
    </div>
  )
}

export default AsyncExample