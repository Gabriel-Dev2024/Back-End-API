const express = require('express');

const 

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json())
app.use('/tasks', )

app.listen(port, () => console.log(`API rodando na porta ${port}`));