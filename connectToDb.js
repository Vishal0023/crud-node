import mongoose from "mongoose";

const connectToDb = async ()=>{
    try {
        const url = process.env.MONGO_DB_URL;
        await mongoose.connect(url);
        console.log('connecting to database successfully')

    } catch (error) {
        console.log(`error occured while connecting with database error is ${error.message}`);
    }
}

export default connectToDb;