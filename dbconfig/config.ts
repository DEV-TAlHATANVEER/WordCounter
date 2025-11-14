import mongoose from 'mongoose';



export default async function connect (){
    try {
        mongoose.connect(process.env.MONGO_URI!)
        const connection=mongoose.connection
        connection.on('connection',()=>{
            console.log('mongo connected');
            
        })
        connection.on('error',(err)=>{
            console.log('mongoo db error ' + err);
            
        } );
        ;
        
    } catch (error) {
        console.log('something went worng inthe db ');
        console.log(error);
        
        
        
    }
}
