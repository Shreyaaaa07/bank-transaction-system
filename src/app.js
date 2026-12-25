const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Basic health/test route
app.get('/', (req, res) => {
  res.send('Bank Transaction System API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});