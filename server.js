const express = require("express")
const cors = require("cors")
const path = require("path")
const analyzeEmail = require("./aiProcessor")

const app = express()
app.get("/test", (req,res)=>{
  res.send("Server working")
})

app.use(cors())
app.use(express.json())

// Serve static files
app.use(express.static(path.join(__dirname, "public")))

// Root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"))
})

// API route
app.post("/analyze-email", async (req,res)=>{

  const {message} = req.body

  try{

    const result = await analyzeEmail(message)

    res.json({
      success:true,
      analysis: result
    })

  }catch(err){

    res.status(500).json({
      success:false,
      error: err.message
    })

  }

})

const PORT = process.env.PORT || 5000

app.listen(PORT, ()=>{
  console.log(`AI Email Agent running on port ${PORT}`)
})