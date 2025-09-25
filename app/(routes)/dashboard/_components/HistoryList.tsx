"use client"
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React, { useState } from 'react'
import AddNewSessionDialog from './AddNewSessionDialog';

function HistoryList() {
    const [historyList,setHistoryList]=useState([]);
  return (
    <div className='mt-8'>
      {historyList.length==0?
      <div className='flex items-center flex-col  p-7 border border-dashed rounded-2xl border-2 '>
        <Image src={'/medical-assistance.png'} alt='empty'
        width={150}
        height={150}
        />
<h2 className='flex-bold text-xl  mt-2'>No Recent Consultation</h2>
<p>It looks like you haven't consulted with any doctors yet.</p>
<AddNewSessionDialog/>


      </div>
      :<div>List</div>
          
    }
    </div>
  )
}

export default HistoryList
