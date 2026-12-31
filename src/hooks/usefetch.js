
import {useState,useEffect} from "react";

const useFetch=(url)=>{
    
      const [data,setData]=useState(null);
      const [loading ,setloading]=useState();

      const[error,seterror]=useState(null);
      useEffect(()=>{
        const fetchData=async ()=>{
            try{
                const response=await fetch(url);
                if(!response.ok){
                    throw new Error(`Error:${response.statusText}`);
                }
                const result=await response.json();
                setData(result);

            }catch(error){
                seterror(error.message);
             } finally{
                setloading(false);

            }
            
        };
        fetchData();
        
      },[])
     return {data, loading, error};
};

export default useFetch;