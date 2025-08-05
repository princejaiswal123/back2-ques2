const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017/TaskDB')
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error(" DB connection error:", err.message)
    process.exit(1)
  })
