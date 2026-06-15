let express = require("express");
let cors = require("cors");
let bookingRoutes= require("./routes/bookingRoutes")

let app =express();
let PORT = process.env.PORT || 9000;

app.use(cors()); //cors makes the connection in the server and the express makes the server
app.use(express.json());

app.get("/", (req, res) => {
    res.send({
        status: "Events backend is running",
        endpoints: ["/get", "/add", "/update/:id", "/delete/:id", "/hello"]
    });
});

app.use("/",bookingRoutes);

app.get("/hello",(req,res)=>
{
    res.send("hellloooooo")
});

app.listen(PORT,()=>{
    console.log(`I am listening on port ${PORT}`);
})
