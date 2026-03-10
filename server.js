const express = require("express")
const cors = require("cors")
const analyzeEmail = require("./aiProcessor")

const app = express()

app.use(cors())
app.use(express.json())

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

app.listen(3000, ()=>{
  console.log("AI Email Agent running on port 3000")
})