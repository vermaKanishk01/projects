const express = require("express");
const connectDb = require("./config/db");
const router = require("./routes/userRoute");

const app = express();

connectDb();

app.use(express.json())


app.get("/", (req, res) => {
    res.send("hello world")
});
app.use("/api/user", router);

app.listen(3000, () => { console.log(`server is listen on port :- 3000`)});