import React from "react";

type Doctor = {
  id: string;
  image: string;
  specialist: string;
  name: string;
};

type Props = {
  doctorAgent: Doctor;
  selectedDoctor: Doctor;
  setSelectedDoctor: (doctor: Doctor) => void;
};

export default function SuggestedDoctorCard({
  doctorAgent,
  selectedDoctor,
  setSelectedDoctor,
}: Props) {
  return (
    <div
      onClick={() => setSelectedDoctor(doctorAgent)}
      className={`flex flex-col items-center border rounded-2xl shadow p-5 hover:border-blue-500 cursor-pointer ${
        selectedDoctor.id === doctorAgent.id ? "border-blue-500" : ""
      }`}
    >
      <img
        src={doctorAgent.image}
        alt={doctorAgent.specialist}
        width={70}
        height={70}
        className="w-[50px] h-[50px] rounded-full object-cover"
      />
      <h2 className="font-bold text-sm text-center">{doctorAgent.name}</h2>
      <p className="text-xs text-center text-gray-500">
        {doctorAgent.specialist}
      </p>
 </div>
);
}
