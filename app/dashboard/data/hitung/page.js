"use client";

import { usePenelitiAhli } from "@/hooks/use-peneliti-ahli";
import { useState } from "react";
import { toast } from "@/components/ui/custom-toaster";
import { ExportButton } from "@/components/export-button";
import { cn } from "@/lib/utils";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Calculator,
    Settings,
    Play,
    CheckCircle2,
    AlertCircle,
    Loader2,
    History,
    Activity
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";

// --- SUB-COMPONENTS (UI) ---

const TestingForm = ({ method, setMethod, testPoint, setTestPoint, onCalculate, isLoading }) => (
    <Card className="border-2 border-indigo-500/10 h-fit">
        <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                <Settings className="h-4 w-4 text-indigo-600" /> Konfigurasi Uji
            </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-wider opacity-60">Pilih Metode</label>
                <div className="grid grid-cols-2 gap-2">
                    {['knn', 'fuzzy'].map((m) => (
                        <Button
                            key={m}
                            variant={method === m ? "indigo" : "outline"}
                            className={cn(
                                "h-14 font-bold transition-all",
                                method === m ? (m === 'knn' ? "bg-indigo-600" : "bg-violet-600") + " text-white" : ""
                            )}
                            onClick={() => setMethod(m)}
                        >
                            {m === 'knn' ? 'KNN' : 'Fuzzy Logic'}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-wider opacity-60">Input Fitur</label>
                <div className="grid gap-3">
                    {['f1', 'f2', 'f3'].map((f, i) => (
                        <div key={f} className="relative">
                            <span className="absolute left-3 top-2.5 text-[10px] font-bold text-muted-foreground uppercase">F{i+1}</span>
                            <Input
                                type="number"
                                className="pl-10 h-11"
                                placeholder={`Nilai kriteria ${i+1}`}
                                value={testPoint[f]}
                                onChange={e => setTestPoint({ ...testPoint, [f]: e.target.value })}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <Button
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 font-bold shadow-lg shadow-indigo-600/20"
                onClick={onCalculate}
                disabled={isLoading || !testPoint.f1}
            >
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                Jalankan Perhitungan
            </Button>
        </CardContent>
    </Card>
);

const AnalysisResult = ({ results }) => {
    if (!results.knn && !results.fuzzy) {
        return (
            <div className="h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-muted-foreground gap-3">
                <Calculator className="h-10 w-10 opacity-20" />
                <p className="text-sm italic">Silakan masukkan data uji dan klik jalankan perhitungan.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.knn && (
                <div className="p-6 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 relative overflow-hidden group">
                    <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-4">Klasifikasi KNN</p>
                    <div className="space-y-4">
                        <div>
                            <p className="text-xs text-muted-foreground italic mb-1">Label Prediksi:</p>
                            <p className="text-4xl font-extrabold tracking-tight">Kategori {results.knn.prediction}</p>
                        </div>
                        <Badge className="bg-emerald-500 hover:bg-emerald-600 font-bold">
                            {(Number(results.knn.confidence || 0) * 100).toFixed(1)}% Confidence
                        </Badge>
                    </div>
                </div>
            )}
            {results.fuzzy?.data && (
                <div className="p-6 rounded-2xl bg-violet-50/50 dark:bg-violet-950/20 border border-violet-100 dark:border-violet-900/40 relative overflow-hidden group">
                    <p className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase tracking-widest mb-4">Fuzzy Inference</p>
                    <div className="space-y-4">
                        <div>
                            <p className="text-xs text-muted-foreground italic mb-1">Skor Defuzzifikasi:</p>
                            <p className="text-4xl font-extrabold tracking-tight">{Number(results.fuzzy.data.value || 0).toFixed(2)}</p>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-bold uppercase opacity-60">
                                <span>Interpretasi: {results.fuzzy.data.category}</span>
                                <span>{Number(results.fuzzy.data.value || 0).toFixed(0)}%</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-violet-500 transition-all pointer-events-none" style={{ width: `${Math.min(100, results.fuzzy.data.value || 0)}%` }} />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const CalculationHistory = ({ history, currentPage, setCurrentPage, itemsPerPage }) => {
    const totalPages = Math.ceil((history?.length || 0) / itemsPerPage);
    const currentItems = history?.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage) || [];

    return (
        <div className="space-y-4 pt-4 border-t">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-60">
                    <History className="h-3 w-3" /> Riwayat Perhitungan
                </div>
                <div className="flex items-center gap-3">
                    {history?.length > 0 && (
                        <>
                            <ExportButton 
                                data={history} 
                                filename="riwayat-perhitungan"
                                mapping={(h) => ({
                                    Waktu: new Date(h.timestamp).toLocaleString('id-ID'),
                                    Metode: h.type,
                                    Input: h.input.join(', '),
                                    Hasil: h.type === 'KNN' ? h.prediction : Number(h.data?.value || 0).toFixed(2)
                                })}
                            />
                            <Badge variant="secondary" className="text-[10px]">{history.length} Sesi</Badge>
                        </>
                    )}
                </div>
            </div>

            <div className="border rounded-xl overflow-hidden">
                <Table>
                    <TableHeader className="bg-muted/30">
                        <TableRow>
                            <TableHead className="text-[10px] font-bold uppercase">Waktu</TableHead>
                            <TableHead className="text-[10px] font-bold uppercase">Metode</TableHead>
                            <TableHead className="text-[10px] font-bold uppercase">Input</TableHead>
                            <TableHead className="text-[10px] font-bold uppercase text-right">Hasil</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currentItems.length > 0 ? currentItems.map((h, i) => (
                            <TableRow key={h.id || i} className="hover:bg-muted/10 transition-colors">
                                <TableCell className="text-[10px] opacity-60">{new Date(h.timestamp).toLocaleTimeString('id-ID')}</TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="text-[9px] font-bold">{h.type}</Badge>
                                </TableCell>
                                <TableCell className="text-[10px] font-semibold">[{h.input.join(', ')}]</TableCell>
                                <TableCell className="text-right font-bold text-xs">
                                    {h.type === 'KNN' ? `Label ${h.prediction}` : Number(h.data?.value || 0).toFixed(2)}
                                </TableCell>
                            </TableRow>
                        )) : (
                            <TableRow><TableCell colSpan={4} className="h-20 text-center text-[10px] italic opacity-50">Kosong</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {totalPages > 1 && (
                <div className="flex justify-end gap-1 pt-2">
                    <Button variant="outline" size="sm" className="h-7 text-[10px] font-bold" onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>Prev</Button>
                    <div className="flex items-center px-2 text-[10px] font-bold bg-muted/50 rounded-md">{currentPage} / {totalPages}</div>
                    <Button variant="outline" size="sm" className="h-7 text-[10px] font-bold" onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>Next</Button>
                </div>
            )}
        </div>
    );
};

// --- MAIN COMPONENT ---

export default function HitungDataPage() {
    // 1. Data & State Management
    const { calculateKNN, calculateFuzzy, isLoading, results, history, error, isMounted } = usePenelitiAhli();
    const [testPoint, setTestPoint] = useState({ f1: "", f2: "", f3: "" });
    const [method, setMethod] = useState("knn");
    const [currentPage, setCurrentPage] = useState(1);

    // 2. Logical Handlers
    const handleCalculate = async () => {
        if (!testPoint.f1 || !testPoint.f2 || !testPoint.f3) return;
        const features = [Number(testPoint.f1), Number(testPoint.f2), Number(testPoint.f3)];
        
        const success = await (method === "knn" ? calculateKNN(features) : calculateFuzzy(features));
        if (success) toast(`Analisis ${method.toUpperCase()} berhasil!`, "success");
    };

    // 3. UI Shell
    if (!isMounted) return (
        <div className="space-y-8 animate-pulse">
            <div className="h-10 w-64 bg-slate-100 rounded-lg" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 h-96 bg-slate-100 rounded-2xl" />
                <div className="lg:col-span-2 h-96 bg-slate-100 rounded-2xl" />
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            <header className="flex flex-col gap-2">
                <h2 className="text-3xl font-extrabold tracking-tight">Perhitungan Data</h2>
                <p className="text-muted-foreground italic">Gunakan algoritma KNN atau Fuzzy Logic untuk analisis presisi.</p>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <TestingForm 
                        method={method} setMethod={setMethod} 
                        testPoint={testPoint} setTestPoint={setTestPoint} 
                        onCalculate={handleCalculate} isLoading={isLoading} 
                    />
                    {error && (
                        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex gap-3">
                            <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
                            <p className="text-xs font-medium text-red-600 italic">Error: {error}</p>
                        </div>
                    )}
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <Card className="h-full">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Hasil Analisis
                            </CardTitle>
                            <Badge variant="outline" className="italic text-[10px]">Real-time</Badge>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            <AnalysisResult results={results} />
                            <CalculationHistory 
                                history={history} 
                                currentPage={currentPage} 
                                setCurrentPage={setCurrentPage} 
                                itemsPerPage={5} 
                            />
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
