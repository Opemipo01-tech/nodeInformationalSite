 const http = require('http');
const fs = require('node:fs');
const path = require("node:path");
let fileName;

 http.createServer(function (req, res) {
   

    if (req.url === "/") {
    fileName = "index.html";
} else if (req.url === "/about") {
    fileName = "about.html";
} else if (req.url === "/contact-me") {
    fileName = "contact-me.html";
} else {
    fileName = "404.html";
}



   const filePath = path.join(__dirname, fileName);

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("Internal Server Error");
            return;
        }

        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
    });

 }).listen(8080,() => {
    console.log("Server successfully running on localhost:8080")
 });