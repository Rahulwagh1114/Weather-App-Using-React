import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp({newInfo}){
  let [wetherInfo,setWeatherInfo]=useState({
        city:"pune",
        feelsLike:32,
         humidity:32,
        temp:23,
        maxTemp:23.3,
        minTemp:23.1,
        wetherDescription: "overcast clouds"

  })
  let updateInfo=(newInfo)=>{
    setWeatherInfo(newInfo)
  }
    return(
        <div style={{textAlign:"center"}}>
            <h1>Weather App </h1>
             <SearchBox updateInfo={updateInfo}/>
             <InfoBox info={wetherInfo}/>
        </div>
    )
}