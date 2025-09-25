"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { DialogClose } from "@radix-ui/react-dialog";
import { ArrowRight } from "lucide-react";

type DoctorAgent = {
  id: number;
  specialist: string;
  description: string;
  image: string;
  agentPrompt: string;
};

const doctorOptions: DoctorAgent[] = [
  {
    id: 1,
    specialist: "General Physician",
    description:
      "Helps with everyday health concerns and provides 24/7 follow-up.",
    image: "/Doctor.png",
    agentPrompt: "You are a friendly and approachable general health expert.",
  },
  {
    id: 2,
    specialist: "Pediatrician",
    description: "Specializes in children’s health, growth, and development.",
    image: "/Doctor1.png",
    agentPrompt: "You speak gently and know how to handle kids and concerned parents.",
  },
];

type AddNewSessionDialogProps = {
  sessionId?: string;
};

export default function AddNewSessionDialog({ sessionId }: AddNewSessionDialogProps) {
  const [symptoms, setSymptoms] = useState<string>("");
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCancel = () => {
    setSymptoms("");
    setStep(1);
    setSelectedDoctorId(null);
  };

  const handleNext = () => {
    if (symptoms.trim()) {
      setStep(2);
    }
  };

  const handleStartConsultation = async () => {
    if (!selectedDoctorId) return;
    setLoading(true);

    try {
      const selectedDoctor = doctorOptions.find((d) => d.id === selectedDoctorId);
      if (!selectedDoctor) throw new Error("Doctor not found");

      const res = await fetch("/api/session-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          doctorId: selectedDoctor.id.toString(),
          agentPrompt: selectedDoctor.agentPrompt,
          symptoms,
        }),
      });

      if (!res.ok) throw new Error("Failed to save session");

      // No alert, just reset
      handleCancel();
    } catch (error) {
      console.error("Error saving session:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button className="mt-3">+ Start a Consultation</Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-full">
        <DialogHeader>
          <DialogTitle>{step === 1 ? "Add Symptoms" : "Choose a Doctor"}</DialogTitle>
          <DialogDescription>
            {step === 1 && (
              <div>
                <h2 className="mb-2 font-semibold">Add Symptoms or Other Details</h2>
                <Textarea
                  placeholder="Add details here..."
                  className="h-[200px]"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                />
              </div>
            )}

            {step === 2 && (
              <div className="flex gap-8 mt-4 justify-center">
                {doctorOptions.map((doctor) => (
                  <div
                    key={doctor.id}
                    onClick={() => setSelectedDoctorId(doctor.id)}
                    className={`cursor-pointer border-2 rounded-lg p-4 flex flex-col items-center transition shadow-sm ${
                      selectedDoctorId === doctor.id
                        ? "border-blue-600 shadow-lg"
                        : "border-gray-300"
                    }`}
                    style={{ width: "200px" }}
                  >
                    <img
                      src={doctor.image}
                      alt={doctor.specialist}
                      className="w-full h-40 object-cover rounded-md mb-3"
                    />
                    <h3 className="font-semibold text-center">{doctor.specialist}</h3>
                    <p className="text-sm text-center text-gray-600">{doctor.description}</p>
                  </div>
                ))}
              </div>
            )}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <DialogClose onClick={handleCancel}>
            <Button variant={"outline"} disabled={loading}>
              Cancel
            </Button>
          </DialogClose>

          {step === 1 && (
            <Button
              onClick={handleNext}
              disabled={!symptoms.trim()}
              className="flex items-center gap-1"
            >
              NEXT <ArrowRight />
            </Button>
          )}

          {step === 2 && (
            <Button
              onClick={handleStartConsultation}
              disabled={!selectedDoctorId || loading}
              className="flex items-center gap-1"
            >
              {loading ? "Saving..." : "Start Consultation"}
              <ArrowRight />
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
