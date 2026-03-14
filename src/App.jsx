import React, { useState } from 'react'
import './App.css'

function App() {
  const [people, setPeople] = useState([])

  const [form, setForm] = useState({ name: '', birthday: '', gender: '', address: '' })

  const [editingIndex, setEditingIndex] = useState(null)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    if (editingIndex !== null) {
      const updated = [...people]
      updated[editingIndex] = form
      setPeople(updated)
      setEditingIndex(null)
    } else {
      setPeople([...people, form])
    }
    setForm({ name: '', birthday: '', gender: '', address: '' })
  }

  const handleEdit = i => {
    setForm(people[i])
    setEditingIndex(i)
  }

  const handleDelete = i => setPeople(people.filter((_, index) => index !== i))

  return (
    <>
      <h1>Activity 5</h1>
      <h2>Please input your details</h2>

      <form onSubmit={handleSubmit}>
        <p>
          <label>Name </label>
          <input name='name' value={form.name} onChange={handleChange} />
        </p>

        <p>
          <label>Birthday </label>
          <input type='date' name='birthday' value={form.birthday} onChange={handleChange} />
        </p>

        <p>
          <label>Gender </label>
          <input name='gender' value={form.gender} onChange={handleChange} />
        </p>

        <p>
          <label>Address </label>
          <input name='address' value={form.address} onChange={handleChange} />
        </p>

        <button type='submit'>{editingIndex !== null ? 'Update' : 'Add'} Person</button>
      </form>

      <ul>
        {people.map((p, i) => (
          <li key={i} className={editingIndex === i ? 'active' : ''}>
            <p><strong>{p.name}</strong></p>
            <p>Birthday: {p.birthday}</p>
            <p>Gender: {p.gender}</p>
            <p>Address: {p.address}</p>
            <button onClick={() => handleEdit(i)}>Edit</button>
            <button onClick={() => handleDelete(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App