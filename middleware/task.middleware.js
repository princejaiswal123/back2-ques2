const validateTask = (req, res, next) => {
    const { title, description, priority } = req.body
  if (!title || !description || !priority) {
    return res.status(400).json({ error: "Incomplete Data Received" });
  }
    const allowed = ['low', 'medium', 'high']
   if (!allowed.includes(priority.toLowerCase())) {
    return res.status(400).json({ error: "Priority must be low, medium or high" })
  }
    req.body.priority = priority.toLowerCase()
  next()
}
module.exports = validateTask