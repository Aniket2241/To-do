const express=require('express')
const cors=require('cors');

const app= express()
let todos=[]
app.use(cors());
app.use(express.json())
app.get('/todos',(req,res)=>{
    res.json(todos);
})
app.post('/todos', (req, res) => {
    const { title, description } = req.body;
    if (!title || !description) {
        return res.status(400).json({ error: "Title and description are required" });
    }

    const newTodo = {
        id: Date.now(),            
        title,
        description,
        completed: false,          
        createdAt: new Date()      
    };

    todos.push(newTodo);

    res.status(201).json({
        message: "Todo created successfully",
        todo: newTodo
    });
});


app.delete('/todos/:id', (req, res) => {
  const id = Number(req.params.id);

  todos = todos.filter(todo => todo.id !== id);

  res.json({ message: "Todo deleted successfully" });
});



app.listen(4000,()=>{
    console.log("Server started at port 4000");
})