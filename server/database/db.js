import mongoose from 'mongoose';


const DBConnection = async () =>{
    const MONGODB_URI = `mongodb+srv://jalal:jalal123@file-sharing.agfuvgz.mongodb.net/?appName=file-sharing`;
    try{
        await mongoose.connect(MONGODB_URI);
        console.log('Database connected successfully');
    }catch(error){
        console.log('Error while connecting to database', error.message);
    }


}
export default DBConnection;