import React, { useEffect, useState } from 'react'

const TodoComplete = () => {
    const [todo, setTodo] = useState([])
    const [input, setInput] = useState('')
    const [filterTodos, setFilterTodos] = useState('all')
    const [loading, setLoading] = useState(false)

    async function fetchData() {
        try {

            const response = await fetch('https://dummyjson.com/todo')
            const result = await response.json()
            setTodo(result.todos)
            setLoading(true)
        } catch (error) {
            console.log(error, 'erron while fetching the data')
        }
    }
    function handleAdd(e) {
        e.preventDefault()
        if (!input.trim()) return
        // const data = [...todo, {
        //     id: Date.now(),
        //     todo: input.trim(),
        //     completed: false
        // }]
        const newData = {
            id: Date.now(),
            todo: input.trim(),
            completed: false
        }
        setTodo(prev => [...prev, newData])
        setInput('')
    }

    function handleToggle(userId) {
        const newData = todo.map((item) =>
            item.id === userId
                ? { ...item, completed: !item.completed }
                : item
        )

        setTodo(newData)
    }

    const filteredTodos = todo.filter((item) => {
        if (filterTodos === 'completed') {
            return item.completed === true
        }
        if (filterTodos === 'pending') {
            return item.completed === false
        }

        return true
    })

    //load form the local or fetch
    useEffect(() => {
        const savedData = localStorage.getItem('todoData')
        if (savedData !== null) {
            setTodo(JSON.parse(savedData))
            setLoading(true) //seting loading so that i can store the data in localStrogae when the dependency of useeffect changes
        } else {
            fetchData()
            // setLoading(true) 
        }
    }, [])

    //setting the data in localStorage when it comes for first time(that mean loading is true) or whenever why state(todo) changes
    useEffect(() => {
        if (loading) {
            localStorage.setItem('todoData', JSON.stringify(todo))
        }
    }, [todo, loading])

    return (
        <div>
            {/* Adding */}
            <form onSubmit={handleAdd}>
                <input type="text" placeholder='enter your next task' value={input} onChange={(e) => setInput(e.target.value)} />
                <button type='submit'>Add</button>
            </form>

            {/* filtering todos */}
            <div>
                <button onClick={() => setFilterTodos('all')}>All</button>
                <button onClick={() => setFilterTodos('completed')}>Completed</button>
                <button onClick={() => setFilterTodos('pending')}>Pending </button>
            </div>

            {/* length of todos */}
            <div>
                <h2>All Todos: {todo.length}</h2>
                <h1>Completed: {todo.filter((item) => item.completed).length}</h1>
                <h2>Pending: {todo.filter((item) => item.completed === false).length}</h2>
            </div>

            {/* showing todos */}
            {filteredTodos.map((item) => (
                <div key={item.id}>
                    <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => handleToggle(item.id)}
                    />
                    {String(item.completed)}
                    <h2>{item.todo}</h2>
                    <button
                        onClick={() => setTodo(prev => prev.filter(val => val.id !== item.id))} >Delete</button>
                </div>
            ))}
        </div>
    )
}

export default TodoComplete