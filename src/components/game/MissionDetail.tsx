"use client";
import { useState } from "react";
import { Mission } from "@/data/missions";
import { createClient } from "@/lib/supabase/client";
import { Upload, ArrowLeft, CheckCircle2 } from "lucide-react";

interface MissionDetailProps {
  mission: Mission;
  onComplete: (id: number, data: any) => void;
  onBack: () => void;
  isCompleted: boolean;
}

export default function MissionDetail({
  mission,
  onComplete,
  onBack,
  isCompleted,
}: MissionDetailProps) {
  const [input, setInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const supabase = createClient();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setUploading(true);
    const file = e.target.files[0];
    const fileExt = file.name.split(".").pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `proofs/${mission.id}/${fileName}`;

    // Subida ficticia si no tienes el bucket configurado aún, para que no falle la demo
    // En producción: await supabase.storage.from('mission-proofs').upload(filePath, file);
    
    setTimeout(() => {
      setUploading(false);
      onComplete(mission.id, { proofUrl: filePath });
    }, 1500);
  };

  const handleSubmitCode = () => {
    if (
      mission.correctCode &&
      input.toLowerCase().trim() === mission.correctCode.toLowerCase()
    ) {
      onComplete(mission.id, { code: input });
    } else {
      setError("Código incorrecto. Intenta de nuevo.");
    }
  };

  if (isCompleted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in">
        <CheckCircle2 className="w-20 h-20 text-green-500 mb-4" />
        <h2 className="text-3xl font-orbitron font-bold text-white mb-2">
          ¡MISIÓN COMPLETADA!
        </h2>
        <p className="text-green-400 text-lg font-medium">
          Has ganado +{mission.reward} XP
        </p>
        <button
          onClick={onBack}
          className="mt-8 text-gray-400 hover:text-white underline"
        >
          Volver a la lista
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center text-purple-300 hover:text-white transition-colors mb-2"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </button>

      <div className="bg-[#1e1b3c] border border-purple-500/30 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-orbitron font-bold text-white">
            {mission.name}
          </h2>
          <span className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full text-sm font-bold border border-purple-500/30">
            +{mission.reward} XP
          </span>
        </div>

        <div className="space-y-4 mb-8">
          <h3 className="text-sm font-bold text-purple-400 uppercase tracking-wider">
            OBJETIVO
          </h3>
          <p className="text-lg text-gray-200 leading-relaxed">
            {mission.goal}
          </p>
          
          {mission.clue && (
            <div className="bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded-r">
              <p className="text-yellow-200 text-sm italic">💡 Pista: {mission.clue}</p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {mission.type === "code" && (
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Ingresa el código secreto..."
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError("");
                }}
                className="w-full bg-black/30 border-2 border-purple-500/30 rounded-lg p-4 text-white focus:border-purple-500 focus:outline-none transition-all placeholder:text-gray-600"
              />
              {error && <p className="text-red-400 text-sm animate-pulse">{error}</p>}
              <button
                onClick={handleSubmitCode}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 rounded-lg font-orbitron tracking-wider transition-all shadow-lg shadow-purple-600/20"
              >
                VERIFICAR CÓDIGO
              </button>
            </div>
          )}

          {mission.type === "photo" && (
            <div className="border-2 border-dashed border-purple-500/30 rounded-xl p-8 text-center hover:border-purple-500/60 transition-all bg-black/20">
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
                id="file-upload"
                disabled={uploading}
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mb-4">
                  <Upload className="w-8 h-8 text-purple-400" />
                </div>
                <span className="text-purple-200 font-medium">
                  {uploading ? "Subiendo..." : "Toca para subir tu prueba"}
                </span>
                <span className="text-gray-500 text-xs mt-2">
                  JPG, PNG (Max 5MB)
                </span>
              </label>
            </div>
          )}

          {mission.type === "text" && (
             <div className="text-center p-4 border border-purple-500/30 rounded-lg bg-purple-900/10">
                <p className="text-gray-400 mb-4">Ingresa tu respuesta</p>
                <button 
                    onClick={() => onComplete(mission.id, {text: "Completed"})}
                    className="w-full bg-green-600 py-3 rounded-lg font-bold text-white"
                >
                    ENVIAR RESPUESTA (SIMULADO)
                </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}