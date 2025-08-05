const express = require('express');
   const Task = require('../models/task.model');
const validateTask = require('../middleware/task.middleware')

const router = express.Router();
router.post('/', validateTask, async (req, res) => {
  try {
    const exists = await Task.findOne({ title: req.body.title });
    if (exists) return res.status(409).json({ error: 'Title must be unique' });

    const task = new Task(req.body);
      await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})
router.get('/', async (req, res) => {
  try {
    const { priority, isCompleted } = req.query;
    const filter = {};
    if (priority) filter.priority = priority.toLowerCase();
    if (isCompleted) filter.isCompleted = isCompleted === 'true';

    const tasks = await Task.find(filter);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})
router.patch('/:id', validateTask, async (req, res) => {
  try {
    const update = req.body;

    if (update.isCompleted === true) {
      update.completionDate = new Date();
    }

        const task = await Task.findByIdAndUpdate(req.params.id, update, { new: true })
      if (!task) return res.status(404).json({ error: 'Task not found' })
    res.json(task)
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})
   router.delete('/', async (req, res) => {
  try {
    const { priority } = req.query;
    if (!priority) return res.status(400).json({ error: 'Priority is required'})

      const result = await Task.deleteMany({ priority: priority.toLowerCase()})
      res.json({ message: `${result.deletedCount} task(s) deleted` })
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})
module.exports = router