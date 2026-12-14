import React, { useState } from 'react'
import useDebounce from './useDebounce'

const Debounce2 = () => {
    const [input, setInput] = useState("")

    const debounceValue = useDebounce(input, 500)
    function handleInput(e) {
        setInput(e.target.value)
    }

    console.log(debounceValue, 'input')
    return (
        <div>
            <input type="text" value={input} onChange={handleInput} />
            <h2>input: {input}</h2>
            <h2>Debounce: {debounceValue}</h2>
        </div>
    )
}

export default Debounce2