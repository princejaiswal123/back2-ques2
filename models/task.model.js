const mongoose = require('mongoose')
  const TaskSchema = new mongoose.Schema({
   title: { type: String, unique: true, required: true },
    description: String,
  priority: String,
  isCompleted: { type: Boolean, default: false },
  completionDate: Date,
  dueDate: Date
})
module.exports = mongoose.model('Task', TaskSchema)