import React, { useState } from 'react';
import './Country.css'

const Country = ({country , handleVisitedCountry,handleVisitedFlag}) => {

    const [visited,setvisited]= useState(false)

    const handleVisited=()=>{
        setvisited(visited? false : true)
        handleVisitedCountry(country)
    }

    return (
        <div className={`country ${visited && 'country-visited' }`}>
            <h3>Name: {country.name.common}</h3>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area}{" "}
                {
                    country.area.area>300000 ?  "Large Country " : "Small Country"
                }
            </p>
            <div className='buttons'>
                <button onClick={handleVisited}>{visited? "Visited" : "Not Visited"}</button>
                <button onClick={()=>{handleVisitedFlag(country.flags.flags.png)}}>Add Visited Flag</button>
            </div>
            
        </div>
    );
};

export default Country;