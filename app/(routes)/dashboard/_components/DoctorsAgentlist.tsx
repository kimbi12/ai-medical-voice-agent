import { AIDoctorAgents } from '@/public/shared/list'
import { index } from 'drizzle-orm/gel-core'
import React from 'react'
import DoctorAgentcard from './DoctorAgentcard'

function DoctorsAgentlist() {
  return (
    <div className='mt-10'>
      <h2 className='font-bold text-xl font-sans'>AI Specialist Doctors Agent</h2>

      
      <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5  gap-3 mt-5'>
        {AIDoctorAgents.map((doctor,index) =>(
            <div key={index}>
                <DoctorAgentcard doctorAgent={doctor}/>

            </div>
    ))}
      </div>
    </div>
  )
}

export default DoctorsAgentlist
