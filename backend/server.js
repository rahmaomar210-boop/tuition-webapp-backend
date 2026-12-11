
// Logger middleware
const express = require("express");

const app = express();

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


// GET /lesson route
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

app.get("/lessons", (req, res) => {

    const lessons = [
        { id: 1, subject: "Maths", location: "Hendon", price: 40, spaces: 10 },
        { id: 2, subject: "English", location: "Ealing", price: 32, spaces: 9 },
        { id: 3, subject: "Science", location: "Brent Cross", price: 28, spaces: 5 },
        { id: 4, subject: "Media Studies", location: "Slough", price: 30, spaces: 5 },
        { id: 5, subject: "Art", location: "Dollis Hill", price: 35, spaces: 8 },
        { id: 6, subject: "Music", location: "Enfield", price: 20, spaces: 5 },
        { id: 7, subject: "History", location: "Brent Cross", price: 37, spaces: 7 },
        { id: 8, subject: "Computer Science", location: "Wembley", price: 45, spaces: 5 },
        { id: 9, subject: "Sociology", location: "Kingsbury", price: 35, spaces: 6 },
        { id: 10, subject: "Geography", location: "Mill Hill", price: 40, spaces: 5 }
    ];

    res.json(lessons);

});