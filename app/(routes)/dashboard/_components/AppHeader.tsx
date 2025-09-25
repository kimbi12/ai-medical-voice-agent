import React from 'react';
import Image from 'next/image';
import { UserButton } from '@clerk/nextjs';


const menuOptions = [
    {
        id:1,
        name: 'Home',
        path: '/home'
    },
     {
        id:2,
        name: 'Histroy',
        path: '/history'
    },
     {
        id:4,
        name: 'Pricing',
        path: '/pricing'
    },
     {
        id:1,
        name: 'Profile',
        path: '/profile'
    },
]

function  AppHeader(){
    return (
           <div className='font-semibold flex items-center justify-between p-4 shadow px-10 md:px-20 lg:px-40 '>
               <Image src={'/logo.svg'} alt='logo' width={70} height={70}/>
               
                <div className=' hidden md:flex gap-12 items-center'>
                   {menuOptions.map((option,index)=>(
                       <div key={index}>
                           <h2 className='hover:font-bold cursor-pointer transition'>{option.name}</h2>
   
                       </div>
   
                   ))}
               </div>
               <UserButton/>
           </div>
       )
   }
   

export default AppHeader ;
