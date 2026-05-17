import express from "express"
import { connectDB } from "./db.js"
import  'dotenv/config'
import authRoute from "./routes/userRoute.js"
import cors from "cors"
import reviewRoute from "./routes/reviewRoute.js"
import favouriteRoute from "./routes/favouriteRoute.js"
const app = express()

app.use(cors())
app.use(express.json())

app.use('/auth',authRoute)
app.use('/movies/',reviewRoute)
app.use('/favourites', favouriteRoute)

const port = process.env.port || 3000
const uri = process.env.mongo_uri

async function main(){
    try { 
        await connectDB(uri)
        app.listen(port,() => {
            console.log(`Server running on port ${port}`)
        })
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}
main()