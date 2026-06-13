import React, { useState } from 'react'

const App = () => {

  const [toDoList, setToDoList] = useState([]);

  const saveToDoList = (e) => {
    e.preventDefault();

    const toName = e.target.toName.value;
    console.log(toName);
  } 

  return (
    <div className="box">
      <h1>To Do List</h1>
      <form className='form' onSubmit={saveToDoList}>
        <input type="text" name='toName' />
        <button type="submit">Add</button>
      </form>
    </div>
  )
}

export default App