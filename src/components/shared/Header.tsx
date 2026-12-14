"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import dynamic from "next/dynamic";

const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });
const preloadMobileMenu = () => { import("./MobileMenu"); };

export default function Header() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      setLoading(false);
    }
    getUser();
  }, [supabase]);

  const navLinks: { label: string; href?: string; onClick?: () => void }[] = [
    { label: "Início", href: "/" },
    { label: "Estoque", href: "/catalogo" },
    { label: "Vender", onClick: () => toast.info("Em breve: Funcionalidade de venda de veículos.") },
    { label: "Sobre", onClick: () => toast.info("Em breve: Saiba mais sobre nossa história.") },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group transition-transform hover:scale-[1.02]">
            <Logo className="h-9" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              link.href ? (
                <Link 
                  key={link.label}
                  href={link.href} 
                  className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-900 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <button 
                  key={link.label}
                  onClick={link.onClick}
                  className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-900 hover:text-primary transition-colors text-left"
                >
                  {link.label}
                </button>
              )
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {!loading && (
              <Button asChild variant="ghost" className="hidden sm:flex gap-2 rounded-full px-6 text-[10px] font-black uppercase tracking-widest hover:bg-black hover:text-white border-2 border-black/5 transition-all">
                <Link href={user ? "/meu-perfil" : "/login"}>
                  <User className="size-4" />
                  {user ? "Minha Conta" : "Entrar"}
                </Link>
              </Button>
            )}
            
            <Button 
              size="icon" 
              variant="ghost" 
              className="md:hidden rounded-full hover:bg-black/5"
              onPointerDown={preloadMobileMenu}
              onClick={() => { setMenuLoaded(true); setIsMenuOpen(true); }}
            >
              <div className="flex flex-col gap-1 items-end">
                <div className="w-5 h-0.5 bg-slate-900 rounded-full" />
                <div className="w-3 h-0.5 bg-slate-900 rounded-full" />
              </div>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu - carregado sob demanda */}
      {menuLoaded && (
        <MobileMenu
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          navLinks={navLinks}
          loading={loading}
          user={user}
          onSignOut={() => {
            supabase.auth.signOut();
            setIsMenuOpen(false);
            window.location.reload();
          }}
        />
      )}
    </>
  );
}
