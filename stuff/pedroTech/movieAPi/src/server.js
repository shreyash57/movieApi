import express from "express";
import { config } from "dotenv";
// importing routes
import movieRoutes from "./routes/movieRoutes.js"
import { connectDB, disconnectDB } from "./config/db.js";
config()
connectDB()

const app = express()
const PORT = 5001

app.use('/movies', movieRoutes)
app.listen(PORT,() => {
    console.log(`listening to port ${PORT}`)
})

process.on("unhandledRejection",async (err) => {
    console.error("Unhandled Rejection:",err)
    await disconnectDB()
    process.exit()
})

process.on("uncaughtException",async(err) => {
    console.error("Uncaught exception",err)
    await disconnectDB()
    process.exit()
})

process.on("SIGTERM",async(err) => {
    console.error('SIGTERM',err)
    disconnectDB()
    process.exit()
})