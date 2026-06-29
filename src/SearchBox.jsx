import { useState } from 'react';

import Alert from "@mui/material/Alert";

import "./SearchBox.css";

import TextField from '@mui/material/TextField';
import SendIcon from '@mui/icons-material/Send';
import Button from '@mui/material/Button';

export default function SearchBox({updateInfo}){
    let [city,setCity]=useState("");
    let [err,setErr]=useState(false);


    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="427f8d89f45fd8fec2635590250039d4";

    const getWetherInfo=(async ()=>{
        try{
           let response= await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
           let jsonResponse=await response.json();
           console.log(jsonResponse)
           let result={
            city:city,
            temp:jsonResponse.main.temp,
            maxTemp:jsonResponse.main.temp_max,
            minTemp:jsonResponse.main.temp_min,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feels_like,
            wetherDescription:jsonResponse.weather[0].description
           }
           console.log(result)
           return result;
        }catch (err){
            throw err;
        }
    })

    let handleSearchInput=((event)=>{
        setCity(event.target.value)
    })

    let handleSubmit=( async (event)=>{
        try{
      event.preventDefault();
      console.log(city)
      setCity("")
      let newInfo= await getWetherInfo();
      updateInfo(newInfo);
        }catch(err){
            setErr(true)
        }
    })
    
    return(
    <div className='Container'>
        <form onSubmit={handleSubmit}>
         <TextField id="city" label="City Name" variant="outlined" 
         value={city} 
         onChange={handleSearchInput}/><br/> <br/>
          <Button variant="contained" type='submit'>
        Search
      </Button><br/>
      {err &&   <Alert severity="warning" onClose={() => {}}>
        This city is not exist !.
      </Alert>}
      </form><br/>
    </div>
    )
}