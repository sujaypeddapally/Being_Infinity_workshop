const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

console.log("I am on server.js");
console.log("I am in earth");


app.listen(port, function(){
    console.log("Server is running on port : http://localhost:" + port)
});
