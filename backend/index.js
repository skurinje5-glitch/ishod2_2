const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

// Parser za JSON podatke
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
// CORS
app.use(cors({origin: '*'}))

app.get("/dohvati_broj/:broj", (req, res) => {
  const broj = req.params.broj;
  results = broj + 1;
  console.log("Rezultat: "+results);
  return res.send(results);
});

app.put("/zbroji", (req, res) => {
  const broj1 = req.body.broj1;
  const broj2 = req.body.broj2;
  
  results = broj1 + broj2;
  console.log("Rezultat: "+results);
  return res.send(results);
});

app.listen(port, function () {
    console.log('Node app is running on port '+ port);
});

