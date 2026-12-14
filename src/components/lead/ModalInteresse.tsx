"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";
import { useState, ReactNode } from "react";

// O formulário (zod, react-hook-form, dialog) só é baixado quando o visitante clica em "Tenho interesse"
const ModalInteresseDialog = dynamic(() => import("./ModalInteresseDialog"), { ssr: false });
const preload = () => { import("./ModalInteresseDialog"); };

interface ModalInteresseProps {
  vehicleId: string;
  vehicleLabel: string;
  sellerWhatsapp: string;
  trigger?: ReactNode; // Optional custom trigger button
}

export default function ModalInteresse({ vehicleId, vehicleLabel, sellerWhatsapp, trigger }: ModalInteresseProps) {
  const [open, setOpenState] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const setOpen = (v: boolean) => { if (v) setLoaded(true); setOpenState(v); };

  return (
    <>
      {trigger ? (
        <div onPointerDown={preload} onClick={() => setOpen(true)} className="w-full">
          {trigger}
        </div>
      ) : (
        <Button 
          onPointerDown={preload}
          onClick={() => setOpen(true)}
          size="lg" 
          className="w-full h-16 font-black text-[10px] tracking-[0.2em] rounded-2xl gap-3 shadow-xl bg-primary hover:bg-primary/90 text-white uppercase transition-all active:scale-95"
        >
          <MessageSquare className="w-5 h-5" />
          TENHO INTERESSE
        </Button>
      )}
      {loaded && (
        <ModalInteresseDialog
          vehicleId={vehicleId}
          vehicleLabel={vehicleLabel}
          sellerWhatsapp={sellerWhatsapp}
          open={open}
          setOpen={setOpen}
        />
      )}
    </>
  );
}
