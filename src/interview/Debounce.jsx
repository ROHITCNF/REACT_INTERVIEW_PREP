import React, { useEffect, useState } from 'react'

const Debounce = () => {
    const [value, setValue] = useState("");
    const handleChange = (event) => {
        setValue(event.target.value);
    }
    useEffect(() => {
        // if empty string return early
        if (value === "") return;
        const debouncedTimer = setTimeout(() => {
            // call your api
            console.log(value);
        }, 300);
        return () => {
            clearTimeout(debouncedTimer);
        }
    }, [value])
    return (
        <div>
            <h2>This is Debounced Search input i.e whatever you type in the input box in a fast way that will go to server by batching together</h2>
            <h3>
                e.g if a type like a - wait 300ms -  wait 300ms b -  wait 300ms - c   then api call will go for each a , b , c seperately
                but if u type like a-b-c-d-e-f-g-h-i-j and between  next letter time taken is  less than 300ms then
                single API call will go i.e for 'abcdefghij'


            </h3>

            <input type="text" value={value} onChange={handleChange} placeholder='Debounced Search' />
        </div>
    )
}

export default Debounce