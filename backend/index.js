//npm init -y
// npm i express
// npm i dotenv
// npm run start agar script main "start":"node index.js " likha hai to warna node index.js sa run hog
// //agar hum na import wali statement use karni hai to phir hum n package.json main likhna hai type:'module'
import express from "express";
import "dotenv/config";
const app = express();
const port = process.env.PORT || 3000;

app.get("/login", (req, res) => {
  res.send("Hello");
});

//iska naam hum /jokes rakh sakta hai magar standar practice hai ka /api/ kar ka likha jata hai 
app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "A joke",
      content: "This is a joke",
    },
    {
      id: 2,
      title: "A joke",
      content: "This is a joke",
    },
    {
      id: 3,
      title: "A joke",
      content: "This is a joke",
    },
    {
      id: 4,
      title: "A joke",
      content: "This is a joke",
    },
  ];
  res.send(jokes);
});
app.listen(port, () => {
  console.log(`App is listening at port ${port}`);
});
