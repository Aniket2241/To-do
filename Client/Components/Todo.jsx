import React, { useEffect, useState } from 'react'

export default function Todo() {
    const [info,setinfo]=useState([])

    async function get(){
    const response= await fetch('http://localhost:4000/todos');
    const data= await response.json();
    console.log(data);
    setinfo(data)

    }
    useEffect(()=>{
   
        get();
    },[]);
       async function deleteTodo(id) {
    await fetch(`http://localhost:4000/todos/${id}`, {
      method: "DELETE"
    }); 
    get();
}
       
  return (
    <div>
      <h3>Todo List</h3>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {info.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          info.map(todo => (
            <div key={todo.id}>
              <p><strong>{todo.title}</strong></p>
              <p>{todo.description}</p>
            <p>Created At: {new Date(todo.createdAt).toLocaleString()}</p>

              <p>Completed: {todo.completed ? "Yes" : "No"}</p>
                <button onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
              <hr />
            </div>
          ))
        )}
      </div>
    </div>
  )
}
