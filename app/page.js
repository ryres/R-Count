"use client";

import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Layers,
  LineChart,
  ShieldCheck,
  Zap,
  Users,
  Database,
  Calculator,
  Menu,
  X
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Fitur", href: "#fitur" },
    { name: "Metode", href: "#metode" },
    { name: "Demo", href: "/peneliti" },
  ];

  return (
    <div className="min-h-screen bg-background selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md h-20">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer group min-w-[150px]">
            <div className="bg-indigo-600 p-2 rounded-xl group-hover:scale-110 transition-transform shadow-lg shadow-indigo-600/20 w-10 h-10 flex items-center justify-center">
              <Calculator className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter">R-COUNT</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10 text-sm font-bold uppercase tracking-widest text-slate-500">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-indigo-600 cursor-pointer transition-colors min-w-[60px] text-center"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 min-w-[150px] justify-end">
            <ThemeToggle />
            <Link href="/login" className="hidden sm:block">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 font-bold px-8 rounded-xl cursor-pointer shadow-lg shadow-indigo-600/20">
                Login
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <div className={cn(
          "fixed inset-x-0 top-20 bg-background border-b z-40 md:hidden transition-all duration-300 ease-in-out overflow-hidden shadow-2xl",
          isMenuOpen ? "max-h-[80vh] opacity-100 py-8" : "max-h-0 opacity-0 py-0"
        )}>
          <div className="container mx-auto px-6 flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-bold tracking-tight text-slate-700 dark:text-slate-300 hover:text-indigo-600 cursor-pointer transition-colors border-b border-slate-100 dark:border-slate-800 pb-4"
              >
                {link.name}
              </a>
            ))}
            <Link href="/login" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700 font-bold py-6 rounded-2xl cursor-pointer">
                Login ke Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 md:pt-40 pb-16 md:pb-20 overflow-hidden min-h-[600px] flex flex-col justify-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 dark:opacity-20 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500 blur-[120px]" />
            <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-violet-500 blur-[120px]" />
          </div>

          <div className="container mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-muted/50 text-[10px] font-black uppercase tracking-widest mb-6 md:mb-8 animate-fade-in shadow-sm h-10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              V1.0 Peneliti Ahli Edition
            </div>

            <div className="min-h-[120px] sm:min-h-[160px] md:min-h-[240px] flex items-center justify-center">
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter max-w-5xl mx-auto leading-[1] md:leading-[0.95] text-slate-900 dark:text-white break-words">
                ANALISIS DATA CERDAS DENGAN <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">R-COUNT</span>
              </h1>
            </div>

            <p className="text-base md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-medium italic min-h-[60px]">
              Platform perhitungan canggih menggunakan metode K-Nearest Neighbors dan Fuzzy Logic untuk pengambilan keputusan yang presisi dan akurat.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/login" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-14 md:h-16 px-8 md:px-10 text-base md:text-lg font-black bg-indigo-600 hover:bg-indigo-700 shadow-2xl shadow-indigo-500/30 rounded-2xl cursor-pointer transition-all hover:scale-105 active:scale-95">
                  MULAI SEKARANG <ArrowRight className="ml-2 h-5 w-5 md:h-6 md:w-6" />
                </Button>
              </Link>
            </div>

            {/* Hero Visualization Mockup */}
            <div className="mt-16 md:mt-24 relative max-w-5xl mx-auto rounded-[1.5rem] md:rounded-[2rem] border-2 md:border-4 border-slate-100 dark:border-slate-800 bg-card shadow-[0_30px_60px_-15px_rgba(79,70,229,0.1)] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-transparent to-violet-500/10 pointer-events-none" />
              <div className="p-3 md:p-5 border-b bg-muted/30 flex items-center gap-3">
                <div className="flex gap-1.5 md:gap-2">
                  <div className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex-1 text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border bg-background text-[8px] md:text-[10px] font-bold text-muted-foreground tracking-tight">
                    dashboard.rcount.app
                  </div>
                </div>
              </div>
              <div className="aspect-[16/9] bg-white dark:bg-slate-900 p-4 md:p-12 grid grid-cols-12 gap-4 md:gap-8">
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-4 md:gap-8">
                  <div className="h-24 md:h-40 rounded-xl md:rounded-3xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 animate-pulse" />
                  <div className="flex-1 rounded-xl md:rounded-3xl bg-indigo-50/50 dark:bg-indigo-950/20 border-2 border-dashed border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-[10px] md:text-sm font-black uppercase tracking-widest italic p-4 text-center">
                    Visualisasi Data Statis Terintegrasi
                  </div>
                </div>
                <div className="hidden lg:flex col-span-4 flex-col gap-8">
                  <div className="h-full rounded-[2.5rem] bg-slate-900 dark:bg-slate-950 flex flex-col p-8 text-white relative overflow-hidden ring-4 ring-indigo-500/10">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <LineChart className="h-32 w-32" />
                    </div>
                    <span className="text-sm font-black uppercase tracking-widest opacity-60">Total Data</span>
                    <span className="text-6xl font-black mt-4 tracking-tighter">1,284</span>
                    <div className="mt-auto pt-6 border-t border-white/10 flex justify-between items-center">
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                        <ArrowRight className="h-3 w-3 -rotate-45" /> 12.5%
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-30">Bulan ini</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Section */}
        <section id="fitur" className="py-20 md:py-32 bg-slate-50/50 dark:bg-slate-950/50 border-y border-slate-100 dark:border-slate-900">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 md:20 space-y-4">
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">Fitur Utama</h2>
              <div className="h-2 w-20 md:w-24 bg-indigo-600 mx-auto rounded-full shadow-lg shadow-indigo-600/30" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[
                {
                  icon: <Zap className="h-8 w-8 md:h-10 md:w-10 text-amber-500" />,
                  title: "AKSES CEPAT",
                  desc: "Kecepatan eksekusi algoritma dioptimalkan dengan backend Python yang tangguh."
                },
                {
                  icon: <Layers className="h-8 w-8 md:h-10 md:w-10 text-indigo-500" />,
                  title: "MULTI-METODE",
                  desc: "Dukungan penuh untuk KNN dan Fuzzy Logic dalam satu ekosistem terpadu."
                },
                {
                  icon: <ShieldCheck className="h-8 w-8 md:h-10 md:w-10 text-emerald-500" />,
                  title: "KEAMANAN DATA",
                  desc: "Enkripsi di LocalStorage dan keamanan bertingkat untuk data network."
                },
                {
                  icon: <LineChart className="h-8 w-8 md:h-10 md:w-10 text-violet-500" />,
                  title: "VISUALISASI",
                  desc: "Tampilkan data kompleks Anda menjadi grafik yang mudah dipahami."
                }
              ].map((feature, idx) => (
                <div key={idx} className="p-8 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all duration-300 transform hover:-translate-y-2 group">
                  <div className="mb-6 md:mb-8 p-3 md:p-4 bg-slate-50 dark:bg-slate-800 rounded-xl md:rounded-2xl w-fit group-hover:scale-110 transition-transform">{feature.icon}</div>
                  <h3 className="text-lg md:text-xl font-black mb-3 md:mb-4 tracking-tight">{feature.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed italic text-xs md:text-sm font-medium">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Methods Section */}
        <section id="metode" className="py-20 md:py-32">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
              <div className="flex-1 space-y-8 md:space-y-10">
                <div className="inline-flex px-4 py-1.5 rounded-full bg-indigo-600 text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-600/30">
                  Metodologi
                </div>
                <h2 className="text-4xl md:text-6xl font-black leading-[1] md:leading-[0.9] tracking-tighter uppercase break-words">HYBRID LOGIC SYSTEM UNTUK HASIL MAKSIMAL</h2>
                <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 leading-relaxed font-medium italic">
                  R-Count tidak hanya memberikan satu perspektif. Kami menggabungkan klasifikasi klasikal (KNN) dengan logika samar (Fuzzy) untuk memastikan setiap keputusan memiliki dasar data yang kuat.
                </p>
                <div className="space-y-4 md:space-y-6">
                  <div className="flex gap-4 md:gap-6 p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border-2 border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer group">
                    <div className="bg-indigo-600 p-3 md:p-4 rounded-xl md:rounded-2xl h-fit group-hover:scale-110 transition-transform">
                      <Calculator className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-black text-lg md:text-xl tracking-tight">K-Nearest Neighbors</h4>
                      <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed italic mt-1 font-medium">
                        Klasifikasi berbasis kedekatan data untuk akurasi pengenalan pola yang intuitif.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 md:gap-6 p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border-2 border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer group">
                    <div className="bg-violet-600 p-3 md:p-4 rounded-xl md:rounded-2xl h-fit group-hover:scale-110 transition-transform">
                      <Layers className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-black text-lg md:text-xl tracking-tight">Fuzzy Logic System</h4>
                      <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed italic mt-1 font-medium">
                        Pemodelan variabel samar untuk pengambilan keputusan dalam kondisi yang tidak pasti.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4 md:gap-6 w-full">
                <div className="space-y-4 md:space-y-6 pt-10 md:pt-16">
                  <div className="aspect-square rounded-[2rem] md:rounded-[3rem] bg-indigo-600 flex flex-col items-center justify-center p-6 md:p-8 text-white shadow-2xl shadow-indigo-600/30 relative overflow-hidden group">
                    <Users className="h-full w-full opacity-10 absolute group-hover:scale-110 transition-transform" />
                    <span className="text-3xl md:text-5xl font-black tracking-tighter">98%</span>
                    <p className="mt-1 md:mt-2 text-[8px] md:text-[10px] uppercase font-black tracking-[0.2em] opacity-60">Akurasi KNN</p>
                  </div>
                  <div className="aspect-square rounded-[2rem] md:rounded-[3rem] bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 p-6 md:p-10 flex flex-col justify-between hover:border-indigo-500 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start">
                      <Database className="h-6 w-6 md:h-8 md:w-8 text-indigo-600 group-hover:rotate-12 transition-transform" />
                      <div className="h-2 md:h-3 w-10 md:w-12 bg-indigo-600 rounded-full" />
                    </div>
                    <div>
                      <span className="text-xl md:text-3xl font-black italic tracking-tighter">BIG DATA</span>
                      <p className="text-[8px] md:text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1 md:mt-2">Scale up ready</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 md:space-y-6">
                  <div className="aspect-[4/5] rounded-[2rem] md:rounded-[3rem] bg-slate-900 p-6 md:p-10 flex flex-col justify-end relative overflow-hidden text-white shadow-2xl ring-4 ring-indigo-500/10 group">
                    <div className="absolute top-0 right-0 w-32 md:w-40 h-32 md:h-40 bg-indigo-500/10 blur-[60px] md:blur-[80px]" />
                    <Zap className="h-16 w-16 md:h-20 md:w-20 text-indigo-500 opacity-20 absolute -top-4 -right-4 rotate-12" />
                    <span className="text-2xl md:text-4xl font-black italic tracking-tighter">REAL-TIME</span>
                    <p className="text-[10px] md:text-xs opacity-50 mt-2 md:mt-4 leading-relaxed italic font-medium">Logika cerdas yang bekerja secara instan.</p>
                  </div>
                  <div className="aspect-square rounded-[2rem] md:rounded-[3rem] bg-indigo-50 dark:bg-indigo-900/20 border-2 border-indigo-100 dark:border-indigo-800 flex items-center justify-center group cursor-pointer overflow-hidden">
                    <div className="p-6 md:p-10 bg-white dark:bg-slate-800 rounded-[1.5rem] md:rounded-[2.5rem] shadow-xl group-hover:rotate-12 transition-transform">
                      <Zap className="h-6 w-6 md:h-10 md:w-10 text-indigo-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-6">
            <div className="bg-indigo-600 rounded-[2.5rem] md:rounded-[3.5rem] p-10 md:p-24 text-center text-white relative overflow-hidden shadow-[0_30px_60px_-10px_rgba(79,70,229,0.3)]">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-50%] left-[-20%] w-[100%] h-[150%] rotate-45 border-r-[100px] md:border-r-[150px] border-white/20" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6 md:mb-8 max-w-4xl mx-auto leading-[1.1] md:leading-none uppercase break-words">SIAP MENGOPTIMALKAN DATA ANDA?</h2>
              <p className="text-base md:text-xl opacity-80 max-w-2xl mx-auto mb-10 md:mb-14 italic font-bold leading-relaxed px-4 md:px-0">
                &quot;Data adalah minyak baru, tapi tanpa alat yang tepat, Anda hanya memiliki tumpukan lumpur.&quot;
              </p>
              <Link href="/login" className="w-full sm:w-auto inline-block">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto h-14 md:h-16 px-8 md:px-12 text-sm md:text-lg font-black tracking-widest uppercase bg-white text-indigo-600 hover:bg-slate-100 rounded-xl md:rounded-2xl cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-xl whitespace-normal py-4 leading-tight">
                  BUKA DASHBOARD R-COUNT
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-slate-100 dark:border-slate-800 py-16 md:py-20 bg-slate-50/30 dark:bg-slate-950/30">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-12 md:mb-16">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-xl">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter">R-COUNT</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-[10px] md:text-sm font-black uppercase tracking-widest text-slate-500">
              <a href="#" className="hover:text-indigo-600 cursor-pointer transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600 cursor-pointer transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary cursor-pointer transition-colors border-2 border-indigo-600/10 px-4 py-1 rounded-full">Support</a>
            </div>
          </div>
          <div className="text-center text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.3em] pt-10 border-t border-slate-100 dark:border-slate-800">
            <p>© 2026 R-COUNT SYSTEM. ALL RIGHTS RESERVED. BANGGA MENGGUNAKAN NEXT.JS & PYTHON.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
