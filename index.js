//  const http = require('http');
// const fs = require('node:fs');
// const path = require("node:path");
// let fileName;

//  http.createServer(function (req, res) {
   

//     if (req.url === "/") {
//     fileName = "index.html";
// } else if (req.url === "/about") {
//     fileName = "about.html";
// } else if (req.url === "/contact-me") {
//     fileName = "contact-me.html";
// } else {
//     fileName = "404.html";
// }



//    const filePath = path.join(__dirname, fileName);

//     fs.readFile(filePath, "utf8", (err, data) => {
//         if (err) {
//             res.writeHead(500, { "Content-Type": "text/plain" });
//             res.end("Internal Server Error");
//             return;
//         }

//         res.writeHead(200, { "Content-Type": "text/html" });
//         res.end(data);
//     });

//  }).listen(8080,() => {
//     console.log("Server successfully running on localhost:8080")
//  });

// http

// express 

const express = require("express");
const path = require("node:path");

const app = express();
const PORT = 3000;

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// About page
app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "about.html"));
});

// Contact page
app.get("/contact-me", (req, res) => {
    res.sendFile(path.join(__dirname, "contact-me.html"));
});

// 404 page (must be last)
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "404.html"));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});