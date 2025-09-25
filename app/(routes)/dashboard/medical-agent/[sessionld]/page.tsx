"use client";

import { useParams } from "next/navigation";
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Circle, PhoneCall, PhoneOff } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Vapi from "@vapi-ai/web";
import { v4 as uuidv4 } from "uuid"; // Added uuid for id generation

type Doctor = {
  id: number;
  name: string;
  specialization: string;
  photoUrl: string;
};

type SessionDetail = {
  id: string;
  notes: string;
  sessionId: string;
  report: any;
  selectedDoctor: Doctor;
  createdOn: string;
};

type Message = {
  role: string;
  text: string;
};

function MedicalVoiceAgent() {
  const { sessionId } = useParams();
  const [sessionDetail, setSessionDetail] = useState<SessionDetail>();
  const [callStarted, setCallStarted] = useState(false);
  const vapiInstance = useRef<any>(null);
  const [callDuration, setCallDuration] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [currentRole, setCurrentRole] = useState<string>("none");
  const [liveTranscript, setLiveTranscript] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);

  // Extracted user info from conversation
  const [userName, setUserName] = useState<string>("");
  const [userAge, setUserAge] = useState<number | null>(null);
  const [complaints, setComplaints] = useState<string>("");
  const [symptoms, setSymptoms] = useState<string>("");

  // Unique ID for the session chat record
  const sessionRecordId = useRef<string>(uuidv4());

  useEffect(() => {
    if (sessionId) {
      axios.get(`/api/session-chat?sessionId=${sessionId}`).then((res) => {
        setSessionDetail(res.data);
      });
    }
  }, [sessionId]);

  useEffect(() => {
    return () => {
      if (vapiInstance.current) {
        vapiInstance.current.stop();
        vapiInstance.current.off("call-start");
        vapiInstance.current.off("call-end");
        vapiInstance.current.off("message");
        vapiInstance.current.off("speech-start");
        vapiInstance.current.off("speech-end");
        vapiInstance.current = null;
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const speak = async (text: string) => {
    if (vapiInstance.current) {
      try {
        await vapiInstance.current.speak(text);
      } catch (error) {
        console.error("Speak error:", error);
      }
    }
  };

  // Function to send collected session info to backend
  const sendSessionInfo = async () => {
    try {
      const userId = "example-user-id"; // Replace with actual user id
      const doctorId = sessionDetail?.selectedDoctor?.id.toString() || "doctor-id";
      const agentPrompt = "AI Medical Voice Agent conversation";

      if (userName && userAge && complaints) {
        await axios.post("/api/save-session-info", {
          id: sessionRecordId.current,
          userId,
          doctorId,
          userName,
          userAge,
          complaints,
          symptoms,
          agentPrompt,
        });
        console.log("Session info saved.");
      } else {
        console.warn("Missing required info: not saving session.");
      }
    } catch (error) {
      console.error("Failed to save session info:", error);
    }
  };

  const StartCall = () => {
    if (vapiInstance.current) {
      return;
    }

    const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_API_KEY!);
    vapiInstance.current = vapi;

    vapi.on("call-start", () => {
      setCallStarted(true);
      setCallDuration(0);
      setCurrentRole("user");
      setLiveTranscript("");
      setMessages([]);
      setUserName("");
      setUserAge(null);
      setComplaints("");
      setSymptoms("");
      sessionRecordId.current = uuidv4(); // Generate new ID on every call start

      timerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    });

    vapi.on("call-end", async () => {
      setCallStarted(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setCallDuration(0); // Reset timer to 00:00
      setCurrentRole("none");
      setLiveTranscript("");

      // Save final session info on call end
      await sendSessionInfo();

      // Reset collected info
      setUserName("");
      setUserAge(null);
      setComplaints("");
      setSymptoms("");
    });

    vapi.on("message", async (message: any) => {
      if (message.type === "transcript") {
        const { role, transcriptType, transcript } = message;

        if (transcriptType === "partial") {
          setLiveTranscript(transcript);
          setCurrentRole(role);
        } else if (transcriptType === "final") {
          setMessages((prev) => [...prev, { role, text: transcript }]);
          setLiveTranscript("");

          // Extract userName if phrase like "My name is ..."
          const nameMatch = transcript.match(/my name is ([a-zA-Z ]+)/i);
          if (nameMatch) setUserName(nameMatch[1].trim());

          // Extract age if phrase like "I am 35 years old" or "I'm 35"
          const ageMatch = transcript.match(/(?:I am|I'm|I'm) (\d{1,3})/i);
          if (ageMatch) setUserAge(parseInt(ageMatch[1], 10));

          // Extract complaints by keywords (very naive example)
          if (role === "user") {
            setComplaints((prev) => (prev ? prev + " " + transcript : transcript));
            setSymptoms((prev) => (prev ? prev + ", " + transcript : transcript));
          }

          // Live update session info after final transcript from user
          if (role === "user") {
            await sendSessionInfo();
          }
        }
      }
    });

    vapi.on("speech-start", () => setCurrentRole("assistant"));
    vapi.on("speech-end", () => setCurrentRole("user"));

    vapi.start(process.env.NEXT_PUBLIC_VAPI_VOICE_ASSISTANT_ID);
  };

  const endCall = () => {
    if (!vapiInstance.current) return;

    vapiInstance.current.stop();
    vapiInstance.current.off("call-start");
    vapiInstance.current.off("call-end");
    vapiInstance.current.off("message");
    vapiInstance.current.off("speech-start");
    vapiInstance.current.off("speech-end");
    vapiInstance.current = null;

    setCallStarted(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setCallDuration(0); // Reset timer
    setCurrentRole("none");
    setLiveTranscript("");

    // Reset collected info
    setUserName("");
    setUserAge(null);
    setComplaints("");
    setSymptoms("");
  };

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div
      className="p-8 border rounded-3xl bg-secondary max-w-5xl mx-auto shadow-lg"
      style={{ fontFamily: "'Times New Roman', serif" }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="p-1 px-2 border rounded-md flex gap-2 items-center">
          <Circle
            className={`h-4 w-4 rounded-full ${
              callStarted ? "bg-green-500" : "bg-red-500"
            }`}
          />{" "}
          {callStarted ? "Connected..." : "Not Connected"}
        </h2>
        <h2 className="font-bold text-xl text-gray-400">{formatDuration(callDuration)}</h2>
      </div>

      <div className="flex items-center flex-col">
        <Image
          src={sessionDetail?.selectedDoctor.photoUrl || "/Doctor.png"}
          alt={sessionDetail?.selectedDoctor.name || "Doctor"}
          width={150}
          height={150}
          className="h-[150px] w-[150px] object-cover rounded-full"
        />
        <h2 className="mt-3 text-xl font-semibold">
          {sessionDetail?.selectedDoctor.specialization || "General Physician"}
        </h2>
        <p className="text-sm text-gray-500 mb-8">AI Medical Voice Agent</p>

        <div className="w-full bg-gray-100 rounded-lg p-6 mb-10 min-h-[140px] overflow-y-auto">
          {messages.slice(-4).map((msg, idx) => (
            <h2 key={idx} className="text-gray-600 mb-2 font-medium">
              {msg.role}: {msg.text}
            </h2>
          ))}
          {liveTranscript && liveTranscript.length > 0 && (
            <h2 className="text-lg text-gray-800 whitespace-pre-wrap leading-relaxed">
              {currentRole}: {liveTranscript}
            </h2>
          )}
        </div>

        {!callStarted ? (
          <Button size="lg" className="mt-4" onClick={StartCall}>
            <PhoneCall className="mr-2" /> Start Call
          </Button>
        ) : (
          <Button size="lg" variant={"destructive"} className="mt-4" onClick={endCall}>
            <PhoneOff className="mr-2" /> Disconnect
          </Button>
        )}
      </div>
    </div>
  );
}

export default MedicalVoiceAgent;
