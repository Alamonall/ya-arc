const express = require('express') 
const app = express()
const port = 8081

function getCels() {
  const celcius = parseFloat((Math.random()*100-1))
  return celcius
}

app.get('/temperature', (req, res) => {
  const { location } = req.query;
  let sensorID = 0;

    switch (location) {
    case "Living Room":
     sensorID = "1"
    case "Bedroom":
     sensorID = "2"
    case "Kitchen":
     sensorID = "3"
    default:
     sensorID = "0"
    }

    res.send({
      Value: getCels(),
      Timestamp: new Date(),
      status: 'active',
      Unit: '°C',
      Location: location,
      SensorID: sensorID
    })
})


app.get('/temperature/:sensorID', (req, res) => {
  const { sensorID } = req.params;
  let location = 'Unknown';

  switch (sensorID) {
    case "1":
     location = "Living Room"
    case "2":
     location = "Bedroom"
    case "3":
     location = "Kitchen"
    default:
     location = "Unknown"
    }

    res.send({
      Value: getCels(),
      Timestamp: new Date(),
      status: 'active',
      Location: location,
      Unit: '°C',
      SensorID: sensorID
    })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
