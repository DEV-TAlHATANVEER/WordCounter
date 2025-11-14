import connent from '@/dbconfig/config'
import { NextRequest, NextResponse } from 'next/server'
import User from '@/models/usersmodel'
import bcrypt from "bcryptjs";
import {sendemail} from '@/_utils/mailer'
connent()

export  async function POST(request:NextRequest){
 try {
     const respoensebody = await request.json()
  console.log(respoensebody);

  const {username, email ,password}= respoensebody

  const IsExistingUser= await User.findOne({email})
  
  if(IsExistingUser){
    return NextResponse.json({error:'User already exit'})
  }

  const salt = await bcrypt.genSalt(10);
  const hashpassword = await bcrypt.hash(password, salt);

  const newuser= new User({
    username,
    email,
    password:hashpassword
  })

  const savedUser= await newuser.save()
  console.log(savedUser);

  await sendemail({email, emailtype:'verified', userid: savedUser._id})

  return NextResponse.json({message:'user created sucessfully',status:200, savedUser})

 } catch (error) {
    return NextResponse.json({message:'Something went wrong '+ error , status:404})
 }
  
  
}