let express = require("express");
let cors = require("cors");
let bookingRoutes= require("./routes/bookingRoutes")

let app =express();
app.use(cors()); //cors makes the connection in the server and the express makes the server
app.use(express.json());
app.use("/",bookingRoutes);

app.get("/hello",(req,res)=>
{
    res.send("hellloooooo")
});

app.listen(9000,()=>{
    console.log("I am listening");
})
