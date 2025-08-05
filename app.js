  const express = require('express');
require('./db');
  const taskRoutes = require('./routes/task.routes');

const app = express()
  app.use(express.json())
   app.use('/tasks', taskRoutes)
const PORT = 3000
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`))