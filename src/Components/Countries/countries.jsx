import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {

    const [visitedCountries,setvisitedCountries] = useState([])

    const handleVisitedCountry=(country)=>{

        const newVisitedCountries=[...visitedCountries,country]
        setvisitedCountries(newVisitedCountries)
    }

    const [flagVisitedCountries,setflagVisitedCountries] = useState([]) 
    
    const handleVisitedFlag=(flag)=>{
        const newVisitedFlags=[...flagVisitedCountries,flag]
        setflagVisitedCountries(newVisitedFlags)

    }

    const countriesData=use(countriesPromise)
    const countries= countriesData.countries;
    return (
        <div>
            <h1>In The Countries: {countries.length}</h1>
            <h2>Total Visited Countries: {visitedCountries.length}</h2>
            <h2>Total Added Flags: {flagVisitedCountries.length}</h2>
            <ol>
                {
                    visitedCountries.map(country=> <li>{country.name.common}</li>)
                }
            </ol>
            <div className='visited-flags-container'>
                {
                flagVisitedCountries.map(flag => <img src={flag} alt="" />)
                }   
            </div>
            <div className='countires'>
                {
                countries.map(country=><Country 
                    key={country.cca3.cca3}
                    country={country}
                    handleVisitedCountry={handleVisitedCountry}
                    handleVisitedFlag={handleVisitedFlag}
                    ></Country>)
                    
            }
            </div>
        </div>
    );
};

export default Countries;