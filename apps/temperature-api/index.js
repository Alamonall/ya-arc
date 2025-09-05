const express = require('express') 
const app = express()
const port = 8081

function getRand(req, res) {
  res.send((Math.random()*100-1).toFixed(0))
}

app.all('/temperature', getRand)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
