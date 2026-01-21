import React, { useEffect, useRef, useState } from 'react'

const Throttle = () => {
    const [dimension, setDimension] = useState({ height: "", width: "" });
    let throtttleTimer = useRef(null); // these kind of value need to be  saved in useRef.

    const handleResize = () => {
        // whenever this function will be called  it will check if timer is running or not if running then it will reject
        // if timer is not running it will allow and  after 500ms it will again make the timer as null
        if (throtttleTimer.current) return;
        throtttleTimer.current = setTimeout(() => {
            throtttleTimer.current = null;

            setDimension({
                height: window.innerHeight,
                width: window.innerWidth,
            });
        }, 500);

    };
    useEffect(() => {
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
            if (throtttleTimer.current) {
                clearTimeout(throtttleTimer.current);
            }
        }
    }, [])
    return (
        <div>
            <h1>Throttle Feature in Frontend</h1>
            <p>Throttle is used to limit the rate at which a function can be called.  <span>e.g here at every 500ms it will allow to call the the function at once</span></p>
            <div>
                {/* Results  */}
                <p>Height : {dimension?.height}</p>
                <p>Width : {dimension?.width}</p>
            </div>

        </div>
    )
}

export default Throttle