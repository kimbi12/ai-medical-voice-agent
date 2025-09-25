import { Button } from '@/components/ui/button';
import { IconArrowRight } from '@tabler/icons-react';
import Image from 'next/image';
import React from 'react';

 export type DoctorAgent = {
  id: number;
  specialist: string;
  description: string;
  image: string;
  agentPrompt: string;
  voiceId?:string
};

type Props = {
  doctorAgent: DoctorAgent;
};

function DoctorAgentcard({ doctorAgent }: Props) {
  // Ensure correct path for images in /public
  const imageSrc = doctorAgent.image?.startsWith('/')
    ? doctorAgent.image
    : `/${doctorAgent.image || 'Doctor.png'}`;

  return (
    <div className="p-3">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-200">
        <Image
          src={imageSrc}
          alt={doctorAgent.specialist || 'Doctor'}
          width={200}
          height={250}
          className="w-full h-[250px] object-cover"
        />
        <div className="p-3">
          <h2 className="font-bold text-lg">{doctorAgent.specialist}</h2>
          <p className="line-clamp-2 mt-1 text-sm text-gray-500">{doctorAgent.description}</p>
          <Button className="w-full mt-3 flex items-center justify-center gap-2">
            Start Consultation <IconArrowRight size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DoctorAgentcard;
