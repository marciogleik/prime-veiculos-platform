"use client";

import Link from "next/link";
import { User, X, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import { motion, AnimatePresence } from "framer-motion";

export type NavLink = { label: string; href?: string; onClick?: () => void };

interface MobileMenuProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  navLinks: NavLink[];
  loading: boolean;
  user: any;
  onSignOut: () => void;
}

// Carregado só quando o visitante abre o menu (tira o framer-motion do carregamento inicial das páginas)
export default function MobileMenu({ isMenuOpen, setIsMenuOpen, navLinks, loading, user, onSignOut }: MobileMenuProps) {
  return (
    <>
      {/* Mobile Menu - Outside Header to avoid backdrop-blur constraints */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-[100] md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-md"
            />

            {/* Menu Content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-[85vw] max-w-sm bg-white shadow-2xl flex flex-col pointer-events-auto"
            >
              <div className="p-6 h-24 flex items-center justify-between border-b border-gray-100">
                <Logo className="h-7" />
                <Button 
                  size="icon" 
                  variant="ghost" 
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-full h-11 w-11 hover:bg-black/5"
                >
                  <X className="size-6 text-slate-400" />
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto py-10 px-8 space-y-10">
                <div className="flex flex-col gap-8">
                  {navLinks.map((link) => (
                    link.href ? (
                      <Link 
                        key={link.label}
                        href={link.href} 
                        onClick={() => setIsMenuOpen(false)}
                        className="text-3xl font-display font-black text-slate-900 flex items-center justify-between group"
                      >
                        {link.label}
                        <div className="w-8 h-px bg-slate-100 group-hover:w-12 group-hover:bg-primary transition-all duration-300" />
                      </Link>
                    ) : (
                      <button 
                        key={link.label}
                        onClick={() => {
                          link.onClick?.();
                          setIsMenuOpen(false);
                        }}
                        className="text-3xl font-display font-black text-slate-900 flex items-center justify-between group text-left"
                      >
                        {link.label}
                        <div className="w-8 h-px bg-slate-100 group-hover:w-12 group-hover:bg-primary transition-all duration-300" />
                      </button>
                    )
                  ))}
                </div>

                {!loading && (
                  <div className="pt-10 border-t border-gray-100">
                    <Button asChild className="w-full h-16 rounded-2xl bg-black text-white font-black tracking-widest text-xs group shadow-xl active:scale-95 transition-all">
                      <Link href={user ? "/meu-perfil" : "/login"} onClick={() => setIsMenuOpen(false)}>
                        <User className="size-5 mr-3 group-hover:scale-110 transition-transform" />
                        {user ? "MINHA CONTA" : "ENTRAR AGORA"}
                      </Link>
                    </Button>
                    
                    {user && (
                      <div className="mt-6 grid grid-cols-2 gap-4">
                        <Button asChild variant="outline" className="h-14 rounded-xl border-gray-200 text-xs font-black tracking-widest hover:bg-slate-50" onClick={() => setIsMenuOpen(false)}>
                          <Link href="/dashboard" className="flex items-center gap-2">
                            <LayoutDashboard className="size-4" />
                            PAINEL
                          </Link>
                        </Button>
                        <Button 
                          variant="ghost" 
                          className="h-14 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-600 text-xs font-black tracking-widest"
                          onClick={onSignOut}
                        >
                          <LogOut className="size-4 mr-2" />
                          SAIR
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="p-8 bg-slate-50 border-t border-gray-100 mt-auto">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 block mb-4">Prime Veículos Platform</span>
                <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                  Excelência automotiva e transparência absoluta em cada detalhe da sua negociação.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
