import User from '@/models/usersmodel';
import nodemailer from 'nodemailer'
import bcrypt from 'bcryptjs';
import { Verified } from 'lucide-react';
import { log } from 'console';


export  const sendemail = async ({email,emailtype,userid}:any)=>{
    try {
        const hashToken = await bcrypt.hash(userid.toString(), 10);
        if(emailtype==='verfied'){
            await User.findByIdAndUpdate(userid,{
                VerifyToken:hashToken,
                VerfiyTokenExpiry:Date.now() + 3600000
            })
        }
        else if(emailtype==='reset'){
             await User.findByIdAndUpdate(userid,{
                ForgotPasswordToken:hashToken,
                ForgotPasswordTokenExpiry:Date.now() + 3600000
            })

        }
            // Looking to send emails in production? Check out our Email API/SMTP product!
            const transporter = nodemailer.createTransport({
                 host: "sandbox.smtp.mailtrap.io",
                 port: 2525,
                auth: {
                    user: "114a0aa68a1e8c",
                    pass: "8e502fceb7fad1"
                     }
                });
    const url=`${process.env.DOMIAN}/verfiyemail?token=${hashToken}`
    const urlrespass=`${process.env.DOMIAN}/forgotpassword?token=${hashToken}`
    const samplehtml= emailtype==='veri]fied' ?
     `
     <p> Click <a href="${url}"> here </a>
     to verifed your email or copy paste the ${url}in your browser`:
    `<p> Click <a href="${url}"> here </a>
     to reset your password or copy paste the ${urlrespass} in your browser`
    console.log(emailtype);
    
    const mailoption={
    from: 'talha@talha.ai',
    to: email,
    subject: emailtype === 'verified' ? 'verified your account' : 'forgot your password' ,
    html: samplehtml, // HTML body
    }
    const emailsend= await transporter.sendMail(mailoption)
    } catch (error) {
        
    }
}