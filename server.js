import app from "./src/app.js";
import { configDotenv } from "dotenv";
import { connectToDB } from "./src/config/database.js";

configDotenv()

connectToDB()



app.listen(3000, () => {
    console.log('Server is running on port 3000')
})