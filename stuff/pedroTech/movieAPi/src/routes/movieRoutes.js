import express from 'express'

const router = express.Router()
router.get('/hello',(req,res) => {
    res.json({message : "hello"})
})

router.post("/hello",(req,res) => {
    res.json({message: "post received"})
})

router.put("/hello",(req,res) => {
    res.json({message : "put"})
})

export default router