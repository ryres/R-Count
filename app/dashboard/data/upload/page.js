"use client";

import { usePenelitiAhli } from "@/hooks/use-peneliti-ahli";
import { useState } from "react";
import { toast } from "@/components/ui/custom-toaster";
import { cn } from "@/lib/utils";
import { ExportButton } from "@/components/export-button";
import * as XLSX from 'xlsx';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Upload,
    FileText,
    CheckCircle2,
    Loader2,
    Database,
    Table as TableIcon,
    Trash2,
    Download,
    FileDown
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";

// --- HELPERS (Logic) ---

const parseFile = async (file, extension, result) => {
    let importedData = [];
    
    if (['xlsx', 'xls', 'csv', 'tsv', 'tab'].includes(extension)) {
        const workbook = XLSX.read(result, { type: 'binary' });
        const json = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { header: 1 });
        json.forEach(row => {
            if (row.length >= 4 && !isNaN(row[0])) {
                importedData.push({ features: [Number(row[1]), Number(row[2]), Number(row[3])], label: String(row[4] || "A") });
            }
        });
    } else if (extension === 'json') {
        const parsed = JSON.parse(result);
        importedData = Array.isArray(parsed) ? parsed : [parsed];
    } else if (extension === 'data') {
        const parsed = JSON.parse(atob(result));
        importedData = Array.isArray(parsed) ? parsed : [parsed];
    } else {
        // Karena ditekankan untuk dijalankan statis tanpa server, kita reject format kompleks
        throw new Error("Silakan gunakan format CSV, XLSX, atau JSON untuk impor data offline.");
    }
    return importedData;
};

// --- SUB-COMPONENTS (UI) ---

const UploadZone = ({ onUpload, isUploading, dragActive, setDragActive }) => (
    <Card className="h-fit">
        <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                <Upload className="h-4 w-4 text-indigo-600" /> Impor Dataset
            </CardTitle>
            <CardDescription className="text-xs italic">Dukung format .csv, .xlsx, atau .json</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div
                className={cn(
                    "border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-4 transition-all",
                    dragActive ? "border-indigo-600 bg-indigo-50/10" : "border-muted-foreground/20 hover:border-indigo-500/50"
                )}
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => { e.preventDefault(); setDragActive(false); onUpload(e); }}
            >
                <div className="h-16 w-16 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center">
                    {isUploading ? <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" /> : <FileText className="h-8 w-8 text-indigo-600" />}
                </div>
                <div className="text-center">
                    <p className="text-sm font-bold tracking-tight">Klik atau seret file ke sini</p>
                    <p className="text-[10px] text-muted-foreground italic mt-1">Maksimum 5MB</p>
                </div>
                <input type="file" className="hidden" id="file-upload" onChange={onUpload} accept=".csv,.json,.xlsx" />
                <Button variant="outline" className="font-bold border-2" onClick={() => document.getElementById('file-upload').click()}>Pilih File</Button>
            </div>
            
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="w-full text-indigo-600 font-bold gap-2">
                        <Download className="h-4 w-4" /> Download Sample
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 font-bold">
                    {['Akademik', 'Kesehatan', 'Produk'].map(s => (
                        <DropdownMenuItem key={s} onClick={() => window.open(`/samples/sample_data_${s.toLowerCase()}.csv`)}>
                            <FileDown className="mr-2 h-4 w-4" /> Data {s} (.csv)
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            <div className="space-y-3 pt-4 border-t">
                {['LocalStorage', 'Cloud Network'].map(s => (
                    <div key={s} className="flex justify-between items-center bg-muted/20 p-2 rounded-lg">
                        <span className="text-[10px] font-bold uppercase opacity-60 flex items-center gap-2">
                            <CheckCircle2 className="h-3 w-3 text-emerald-500" /> {s}
                        </span>
                        <Badge className="bg-emerald-500 text-[8px]">ACTIVE</Badge>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
);

const DatasetPreview = ({ data, onDeleteAll, deleteSingle, currentPage, setCurrentPage, itemsPerPage }) => {
    const totalPages = Math.ceil((data?.length || 0) / itemsPerPage);
    const currentData = data?.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage) || [];

    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                        <TableIcon className="h-4 w-4 text-indigo-600" /> Preview Dataset
                    </CardTitle>
                    <CardDescription className="text-xs italic">Total {data.length} baris data.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <ExportButton 
                        data={data} 
                        filename="dataset-r-count"
                        mapping={(d, idx) => ({ ID: idx + 1, F1: d.features[0], F2: d.features[1], F3: d.features[2], Label: d.label })}
                    />
                    <Button variant="ghost" size="sm" className="text-xs font-bold text-red-500" onClick={onDeleteAll}>Kosongkan</Button>
                </div>
            </CardHeader>
            <CardContent id="dataset-preview" className="flex-1 overflow-auto">
                {data.length > 0 ? (
                    <>
                        <div className="border rounded-xl">
                            <Table>
                                <TableHeader className="bg-muted/30">
                                    <TableRow>
                                        <TableHead className="font-bold text-xs uppercase">ID</TableHead>
                                        <TableHead className="font-bold text-xs uppercase text-center">Fitur</TableHead>
                                        <TableHead className="font-bold text-xs uppercase text-center">Label</TableHead>
                                        <TableHead className="text-right font-bold text-xs uppercase">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {currentData.map((item, idx) => (
                                        <TableRow key={item.id} className="hover:bg-muted/10 transition-colors">
                                            <TableCell className="text-xs opacity-50 font-medium">#{(currentPage - 1) * itemsPerPage + idx + 1}</TableCell>
                                            <TableCell className="text-center">
                                                <div className="flex justify-center gap-1.5">
                                                    {item.features.map((f, i) => <Badge key={i} variant="outline" className="text-[9px] font-bold">{f}</Badge>)}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-center font-bold">
                                                <Badge className="bg-indigo-600">{item.label}</Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-red-50 hover:text-red-500" onClick={() => deleteSingle(item.id)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                        {totalPages > 1 && (
                            <div className="flex justify-end gap-1 pt-4">
                                <Button variant="outline" size="sm" className="h-7 text-[10px] font-bold" onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>Prev</Button>
                                <div className="flex items-center px-2 text-[10px] font-bold bg-muted/50 rounded-md">{currentPage} / {totalPages}</div>
                                <Button variant="outline" size="sm" className="h-7 text-[10px] font-bold" onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>Next</Button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-4 border-2 border-dashed rounded-2xl py-20 opacity-40">
                        <Database className="h-10 w-10" />
                        <p className="text-sm italic">Dataset Kosong</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

// --- MAIN COMPONENT ---

export default function UploadDataPage() {
    const { data, addData, deleteData, isMounted } = usePenelitiAhli();
    const [isUploading, setIsUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    const handleFileUpload = async (e) => {
        const files = e.target.files || (e.dataTransfer && e.dataTransfer.files);
        if (!files?.[0]) return;

        const file = files[0];
        const ext = file.name.split('.').pop().toLowerCase();
        const reader = new FileReader();

        setIsUploading(true);
        reader.onload = async (event) => {
            try {
                const imported = await parseFile(file, ext, event.target.result);
                if (imported.length > 0) {
                    imported.forEach(d => addData(d));
                    toast(`Impor ${imported.length} baris data berhasil!`, "success");
                } else toast("Format data tidak ditemukan.", "error");
            } catch (err) {
                toast(`Upload Error: ${err.message}`, "error");
            } finally {
                setIsUploading(false);
            }
        };

        if (['xlsx', 'xls', 'pdf', 'docx', 'odt'].includes(ext)) reader.readAsBinaryString(file);
        else reader.readAsText(file);
    };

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
                <h2 className="text-3xl font-extrabold tracking-tight">Dataset Penelitian</h2>
                <p className="text-muted-foreground italic">Unggah dan kelola dataset untuk pelatihan model R-Count.</p>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <UploadZone 
                        onUpload={handleFileUpload} 
                        isUploading={isUploading} 
                        dragActive={dragActive} 
                        setDragActive={setDragActive} 
                    />
                </div>

                <div className="lg:col-span-2">
                    <DatasetPreview 
                        data={data} 
                        onDeleteAll={() => data.forEach(d => deleteData(d.id))}
                        deleteSingle={deleteData}
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        itemsPerPage={10}
                    />
                </div>
            </main>
        </div>
    );
}
