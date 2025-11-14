
import mongoose from 'mongoose'



const Userschema= new mongoose.Schema({
    username:{
    type: String,
    required:[true, 'please enter  username'],
    unique: true,
    },
    email:{
    type: String,
    required:[true, 'please enter email'],
    unique: true,
    },
    password:{
    type: String,
    required:[true, 'please enter the passsword ff'],
    },
    Isverified:{
        type:Boolean,
        default :false
    },
    IsAdmin:{
        type:Boolean,
        default:true
    },
    ForgotPasswordToken:String,
    ForgotPasswordTokenExpiry:Date,
    VerifyToken:String,
    VerfiyTokenExpiry:Date

})

const User= mongoose.models.users|| mongoose.model("users",Userschema)

export default User;