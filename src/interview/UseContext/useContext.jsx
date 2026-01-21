import React, { useState } from 'react'
import ThemeContext from './context/ThemeContext'
import Test from './Test'

const UseContext = () => {
    const [theme, setTheme] = useState('light');
    return (
        <ThemeContext.Provider value={theme}>
            <div>
                <h1>Main Page</h1>
                <button onClick={() => {
                    setTheme(theme === "light" ? 'dark' : 'light')
                }}>Change Theme </button>
            </div>
            <Test />
        </ThemeContext.Provider>
    )
}

export default UseContext;