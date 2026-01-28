const express = require("express");
const app = express();
const bodyParser = require('body-parser');
    main ().catch(err => console.log(err));

const port = 80;
const path = require("path");
const fs = require("fs");
const hostname = "127.0.0.1";

    // app.post("/payment", (req, res) => {
    //     const payment = fs.readFileSync("./payment.html");
    //     res.statusCode = 200;
    //     res.setHeader("content-type", "text/html");
    //     res.send(payment);
    // })
     app.get("/payment.html", (req, res) => {
        const payment = fs.readFileSync("./payment.html");
        res.statusCode = 200;
        res.setHeader("content-type", "text/html");
        res.send(payment);
     })
    app.post("/payment.html", (req, res) => {
        const payment = fs.readFileSync("./payment.html");
        res.statusCode = 200;
        res.setHeader("content-type", "text/html");
        res.send(payment);
    })

    app.listen(port, () => {
        console.log(`Server is running at http://${hostname}: ${port}/`);
    })
