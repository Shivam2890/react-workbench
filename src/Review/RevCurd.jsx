import React, { useState } from 'react'
import './revCurd.css'

const RevCurd = () => {
    const [input, setInput] = useState("")
    const [data, setData] = useState([])
    const [edit, setEdit] = useState(null)
    const [search, setSearch] = useState("")

    function handleAdd(e) {
        if (!input.trim()) return

        let newData = [...data, { id: Date.now(), name: input }]
        setData(newData)
        setInput("")
    }

    function handleDelete(id) {
        let delData = data.filter((item) => item.id !== id)
        setData(delData)
    }

    function handleEdit(item) {
        setEdit(item.id)
        setInput(item.name)
    }

    function handleUpdate() {
        if (!input.trim()) return

        let updatedData = data.map(item => {
            if (item.id === edit) {
                return {
                    ...item,
                    name: input
                }
            }
            return item
        })
        setData(updatedData)
        setEdit(null)
        setInput("")
    }

    function handleSubmit(e) {
        e.preventDefault()

        if (edit !== null) {
            handleUpdate()
        } else {
            handleAdd()
        }
    }

    function handleSearch(e){
        e.preventDefault()
        
    }
    return (
        <div className='containter'>
            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Enter Username : </label>
                <input type="text" id='username' value={input} onChange={(e) => setInput(e.target.value)} />
                <button type='submit'>{`${edit !== null ? "Update" : "Add"}`}</button>
            </form>

            <form onSubmit={handleSearch}>
                <label htmlFor="search">Seach username :</label>
                <input type="text" id='search' placeholder='Search username' value={search} onChange={(e) => setSearch(e.target.value)} />
            </form>
            {data.map((item) => (
                <div key={item.id}>
                    <ul >
                        <li className='flex gap-1'>{item.name}
                            <button onClick={() => handleDelete(item.id)}>Delete</button>
                            <button onClick={() => handleEdit(item)}>Edit</button>
                        </li>
                    </ul>

                </div>
            ))}

        </div>
    )
}

export default RevCurd