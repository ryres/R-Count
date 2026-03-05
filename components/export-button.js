"use client"

import React from 'react'
import {
    Download,
    ChevronDown,
    FileText,
    Table as TableIcon,
    Database,
    Code,
    FileJson,
    FileCode,
    FileSpreadsheet,
    FileBox
} from 'lucide-react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
    DropdownMenuLabel
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import * as XLSX from 'xlsx'
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { toJpeg, toPng } from 'html-to-image'

/**
 * Generic Export Button Component
 * @param {Array} data - Raw data to export
 * @param {String} filename - Name of the file (without extension)
 * @param {String} targetId - ID of the element to capture for image export
 * @param {Function} mapping - Optional function to map raw data to export format
 * @param {Array} headers - Optional custom headers for PDF export
 */
export function ExportButton({ data, filename = "data-penelitian", targetId, mapping, headers }) {

    const generateData = () => {
        if (!data || !Array.isArray(data)) return [];

        // Priority 1: Custom mapping function
        if (mapping) {
            return data.map(mapping);
        }

        // Priority 2: Detect old research dataset format (compatibility)
        if (data[0] && data[0].features && data[0].label) {
            return data.map((item, idx) => ({
                ID: idx + 1,
                Fitur_1: item.features[0],
                Fitur_2: item.features[1],
                Fitur_3: item.features[2],
                Label: item.label
            }));
        }

        // Priority 3: Use data as is
        return data;
    }

    const downloadFile = (content, fileName, contentType) => {
        const a = document.createElement("a");
        const file = new Blob([content], { type: contentType });
        a.href = URL.createObjectURL(file);
        a.download = fileName;
        a.click();
        URL.revokeObjectURL(a.href);
    }

    const exportActions = {
        csv: () => {
            const worksheet = XLSX.utils.json_to_sheet(generateData());
            const csvContent = XLSX.utils.sheet_to_csv(worksheet);
            downloadFile(csvContent, `${filename}.csv`, "text/csv");
        },
        xlsx: () => {
            const worksheet = XLSX.utils.json_to_sheet(generateData());
            const workbook = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
            XLSX.writeFile(workbook, `${filename}.xlsx`);
        },
        json: () => {
            const content = JSON.stringify(data, null, 2);
            downloadFile(content, `${filename}.json`, "application/json");
        },
        xml: () => {
            let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<dataset>\n';
            const formattedData = generateData();
            formattedData.forEach((item, i) => {
                xml += `  <item id="${i + 1}">\n`;
                Object.entries(item).forEach(([key, value]) => {
                    xml += `    <${key}>${value}</${key}>\n`;
                });
                xml += `  </item>\n`;
            });
            xml += '</dataset>';
            downloadFile(xml, `${filename}.xml`, "application/xml");
        },
        sql: () => {
            const formattedData = generateData();
            if (formattedData.length === 0) return;
            
            const tableName = filename.replace(/[^a-zA-Z0-9]/g, '_');
            const keys = Object.keys(formattedData[0]);
            let sql = `CREATE TABLE IF NOT EXISTS ${tableName} (${keys.map(k => `${k} TEXT`).join(', ')});\n`;
            
            formattedData.forEach((item) => {
                const values = Object.values(item).map(v => typeof v === 'string' ? `'${v.replace(/'/g, "''")}'` : v);
                sql += `INSERT INTO ${tableName} VALUES (${values.join(', ')});\n`;
            });
            downloadFile(sql, `${filename}.sql`, "text/plain");
        },
        pdf: () => {
            const doc = new jsPDF()
            const formattedData = generateData();
            if (formattedData.length === 0) return;

            doc.text(filename.replace(/-/g, ' ').toUpperCase(), 14, 15)
            
            const pdfHeaders = headers || Object.keys(formattedData[0]);
            const tableData = formattedData.map(row => Object.values(row))
            
            autoTable(doc, {
                head: [pdfHeaders],
                body: tableData,
                startY: 20,
                styles: { fontSize: 8 },
                headStyles: { fillColor: [79, 70, 229] } // Indigo-600
            })
            doc.save(`${filename}.pdf`)
        },
        txt: () => {
            const formattedData = generateData();
            if (formattedData.length === 0) return;

            const keys = Object.keys(formattedData[0]);
            let txt = keys.join("\t") + "\n";
            formattedData.forEach(row => {
                txt += Object.values(row).join("\t") + "\n";
            });
            downloadFile(txt, `${filename}.txt`, "text/plain");
        },
        tsv: () => {
            const worksheet = XLSX.utils.json_to_sheet(generateData());
            const tsvContent = XLSX.utils.sheet_to_csv(worksheet, { FS: "\t" });
            downloadFile(tsvContent, `${filename}.tsv`, "text/tab-separated-values");
        },
        tab: () => exportActions.tsv(),
        rtf: () => {
            let rtf = "{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Calibri;}}\n";
            rtf += `{\\b ${filename.replace(/-/g, ' ')}}\\par\\par\n`;
            generateData().forEach((row, i) => {
                rtf += `${i+1}. ` + Object.entries(row).map(([k,v]) => `${k}:${v}`).join(', ') + "\\par\n";
            });
            rtf += "}";
            downloadFile(rtf, `${filename}.rtf`, "application/rtf");
        },
        docx: () => {
            let docx = `${filename.replace(/-/g, ' ').toUpperCase()}\n\n`;
            generateData().forEach((row, i) => {
                docx += `${i+1}. ` + Object.entries(row).map(([k,v]) => `${k}: ${v}`).join(' | ') + "\n";
            });
            downloadFile(docx, `${filename}.docx`, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
        },
        odt: () => {
            let odt = `${filename.replace(/-/g, ' ').toUpperCase()}\n\n`;
            generateData().forEach((row, i) => {
                odt += `${i+1}. ` + Object.entries(row).map(([k,v]) => `${k}: ${v}`).join(' | ') + "\n";
            });
            downloadFile(odt, `${filename}.odt`, "application/vnd.oasis.opendocument.text");
        },
        data: () => {
            const content = btoa(JSON.stringify(data));
            downloadFile(content, `${filename}.data`, "application/octet-stream");
        },
        png: async () => {
            const node = document.getElementById(targetId);
            if (!node) return;
            const dataUrl = await toPng(node, { backgroundColor: '#ffffff', quality: 1 });
            const link = document.createElement('a');
            link.download = `${filename}.png`;
            link.href = dataUrl;
            link.click();
        },
        jpg: async () => {
            const node = document.getElementById(targetId);
            if (!node) return;
            const dataUrl = await toJpeg(node, { backgroundColor: '#ffffff', quality: 0.95 });
            const link = document.createElement('a');
            link.download = `${filename}.jpg`;
            link.href = dataUrl;
            link.click();
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-11 px-6 font-bold border-indigo-600/20 text-indigo-600 hover:bg-indigo-50 transition-all active:scale-95 shadow-sm">
                    <Download className="mr-2 h-4 w-4" /> Export Data <ChevronDown className="ml-1 h-3 w-3 opacity-50" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="text-[10px] uppercase font-bold text-muted-foreground">Format Populer</DropdownMenuLabel>
                <DropdownMenuItem onClick={exportActions.csv} className="cursor-pointer">
                    <FileText className="mr-2 h-4 w-4 text-emerald-500" /> CSV (Comma Separated)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportActions.xlsx} className="cursor-pointer">
                    <FileSpreadsheet className="mr-2 h-4 w-4 text-green-600" /> Excel (.xlsx)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportActions.pdf} className="cursor-pointer">
                    <FileBox className="mr-2 h-4 w-4 text-red-500" /> PDF Document
                </DropdownMenuItem>
                {targetId && (
                    <>
                        <DropdownMenuItem onClick={exportActions.png} className="cursor-pointer">
                            <Download className="mr-2 h-4 w-4 text-indigo-500" /> Image (PNG)
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={exportActions.jpg} className="cursor-pointer">
                            <Download className="mr-2 h-4 w-4 text-sky-500" /> Image (JPG)
                        </DropdownMenuItem>
                    </>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuLabel className="text-[10px] uppercase font-bold text-muted-foreground">Technical / Dev</DropdownMenuLabel>
                <DropdownMenuItem onClick={exportActions.json} className="cursor-pointer">
                    <FileJson className="mr-2 h-4 w-4 text-amber-500" /> JSON Format
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportActions.xml} className="cursor-pointer">
                    <Code className="mr-2 h-4 w-4 text-blue-500" /> XML Format
                </DropdownMenuItem>
                <DropdownMenuItem onClick={exportActions.sql} className="cursor-pointer">
                    <Database className="mr-2 h-4 w-4 text-slate-600" /> SQL Script
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuLabel className="text-[10px] uppercase font-bold text-muted-foreground">Lainnya (Teks & Dokumen)</DropdownMenuLabel>
                <div className="grid grid-cols-2">
                    <DropdownMenuItem onClick={exportActions.txt} className="cursor-pointer text-[10px]">TXT</DropdownMenuItem>
                    <DropdownMenuItem onClick={exportActions.tsv} className="cursor-pointer text-[10px]">TSV / TAB</DropdownMenuItem>
                    <DropdownMenuItem onClick={exportActions.rtf} className="cursor-pointer text-[10px]">RTF</DropdownMenuItem>
                    <DropdownMenuItem onClick={exportActions.docx} className="cursor-pointer text-[10px]">DOCX</DropdownMenuItem>
                    <DropdownMenuItem onClick={exportActions.odt} className="cursor-pointer text-[10px]">ODT</DropdownMenuItem>
                    <DropdownMenuItem onClick={exportActions.data} className="cursor-pointer text-[10px]">DATA BIN</DropdownMenuItem>
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
