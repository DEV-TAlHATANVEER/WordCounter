import connet from '@/dbconfig/config'
import { NextRequest, NextResponse } from 'next/server'
import User from '@/models/usersmodel'
connet()

export async function POST(request:NextRequest)
{
    try {
        
    } catch (err) {
          return NextResponse.json({error:'SOmething went wrong on the server' + err})
    }

    


    
}