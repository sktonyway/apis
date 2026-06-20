import express from 'express'


const app = express()

app.get('/health', (req,res)=>{
    res.json({
        message:"Server is healthy"
    })
})

app.listen(5000)