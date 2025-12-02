import { useState } from 'react'
import './App.css'
import Todo from '../Components/Todo'
import ADD from '../Components/ADD'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Router>
      <h1>To Do Application</h1>
 <Routes>
     <Route
          path="/"
          element={
            <div>
              <Todo />
              <Link to="/add">
                <button>Add New Task</button>
              </Link>
            </div>
          }
        />
        <Route path="/add" element={<ADD />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
