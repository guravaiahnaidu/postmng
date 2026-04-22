let express=require("express")
let mongoose=require("mongoose")
let cors=require("cors")
let rt=require("./routes/rt")
mongoose.connect("mongodb://localhost:27017/postmngdb").then(()=>{
    console.log("conn is ok")
}).catch(()=>{
    console.log("error in db con")
})

let app=express()
app.listen(5000)
app.use(express.json())
app.use(cors())
app.use("/",rt)