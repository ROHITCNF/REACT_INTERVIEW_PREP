import React from 'react'
import { useContext } from 'react'
import ThemeContext from './context/ThemeContext'
const Test = () => {
    const theme = useContext(ThemeContext);
    console.log(theme);

    return (
        <div>{theme.toUpperCase()} Theme </div>
    )
}

export default Test