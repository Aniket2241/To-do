import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
export default function ADD() {
    const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
const navigate = useNavigate();
    function send(e) {
    e.preventDefault(); 
    fetch("http://localhost:4000/todos", {
      method: "POST",
      headers: {
          "Content-Type": "application/json"
      },
      body: JSON.stringify({
          title,
          description
      })
    })
    .then(res => res.json())
    .then(data => {
      console.log("Response:", data);
      alert("Task created successfully");

      setTitle("");
      setDescription("");
      navigate("/");
    })
    
  }
  return (
       <div>
      <h3>Add Todo</h3>

      <form onSubmit={send} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        
        <input 
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Add</button>

      </form>
    </div>
  )
}
