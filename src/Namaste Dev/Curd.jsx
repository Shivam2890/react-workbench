import React, { useState } from 'react'

const Curd = () => {
  const [input, setInput] = useState("")
  const [data, setData] = useState([])
  const [isId, setIsId] = useState(null)

  function handleAdd(e) {
    e.preventDefault()
    if (!input.trim()) return

    setData(prev => [...prev, { id: Date.now(), text: input }])
    setInput("")
  }

  function handleEdit(userid) {
    const clickUser = data.find(prev => prev.id === userid)

    setInput(clickUser.text)
    setIsId(userid)
  }

  function handleUpdate(e) {
    e.preventDefault()

    if (!input.trim()) return

    // let updatedData = data.map(prev => prev.id === isId ? { ...prev, text: input } : prev)

    let updatedData = data.map(val => {
      if (val.id === isId) {
        return {
          ...val,
          text: input
        }
      }
      return val
    })

    setData(updatedData)
    setInput("")
    setIsId(null)
  }

  function handleCancel(){
    setIsId(null)
    setInput('')
  }

  return (
    <div>
      <form onSubmit={isId ? handleUpdate : handleAdd}>
        <input type="text" placeholder='enter the input' value={input} onChange={(e) => setInput(e.target.value)} />

        <button type='submit'>{isId ? 'update' : 'add'}</button>
        {isId && <button type='button' onClick={handleCancel}>cancel</button>}
      </form>

      {data.map(item => (
        <div key={item.id}>
          <h2>{item.text}</h2>
          <button onClick={() => setData(prev => prev.filter(val => val.id !== item.id))}>Delele</button>
          <button onClick={() => handleEdit(item.id)}>Edit</button>
        </div>
      ))}
    </div>
  )
}

export default Curd