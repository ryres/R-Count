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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
    Plus,
    Search,
    Trash2,
    UserPlus,
    Shield,
    Mail,
    Filter
} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

// --- SUB-COMPONENTS (UI) ---

const UserForm = ({ user, setUser, onSubmit, isEditing, onCancel }) => (
    <Card className="border-2 border-indigo-500/10">
        <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                {isEditing ? <Shield className="h-4 w-4 text-amber-500" /> : <Plus className="h-4 w-4 text-indigo-600" />}
                {isEditing ? 'Edit Profil Peneliti' : 'Tambah Peneliti Baru'}
            </CardTitle>
        </CardHeader>
        <CardContent>
            <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input 
                    placeholder="Nama Lengkap" 
                    value={user.name} 
                    onChange={e => setUser({ ...user, name: e.target.value })} 
                    className="font-medium"
                />
                <Input 
                    type="email" 
                    placeholder="Alamat Email" 
                    value={user.email} 
                    onChange={e => setUser({ ...user, email: e.target.value })} 
                />
                <Select value={user.role} onValueChange={v => setUser({ ...user, role: v })}>
                    <SelectTrigger><SelectValue placeholder="Role" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="user">Peneliti</SelectItem>
                        <SelectItem value="admin">Administrator</SelectItem>
                    </SelectContent>
                </Select>
                <div className="flex gap-2">
                    <Button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 font-bold">
                        {isEditing ? 'Update' : 'Simpan'}
                    </Button>
                    {isEditing && <Button type="button" variant="outline" onClick={onCancel}>Batal</Button>}
                </div>
            </form>
        </CardContent>
    </Card>
);

const UserTable = ({ users, onEdit, onDelete }) => (
    <Card>
        <CardHeader className="border-b bg-muted/20">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                        <Filter className="h-4 w-4 text-indigo-600" /> Daftar Peneliti Terdaftar
                    </CardTitle>
                    <CardDescription className="text-[10px] italic">Total {users.length} personil aktif dalam sistem.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent className="p-0">
            <Table>
                <TableHeader className="bg-muted/10">
                    <TableRow>
                        <TableHead className="font-bold text-xs">PENELITI</TableHead>
                        <TableHead className="font-bold text-xs">KONTAK</TableHead>
                        <TableHead className="font-bold text-xs text-center">OTORITAS</TableHead>
                        <TableHead className="font-bold text-xs text-right">AKSI</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((u) => (
                        <TableRow key={u.id} className="hover:bg-muted/30 transition-colors">
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center text-xs font-bold text-indigo-600">
                                        {u.name.charAt(0)}
                                    </div>
                                    <span className="font-bold text-sm tracking-tight">{u.name}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-1.5 text-xs opacity-70 italic">
                                    <Mail className="h-3 w-3" /> {u.email}
                                </div>
                            </TableCell>
                            <TableCell className="text-center">
                                <Badge className={cn("font-bold text-[10px]", u.role === 'admin' ? "bg-indigo-600" : "bg-slate-500")}>
                                    {u.role.toUpperCase()}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <div className="flex justify-end gap-1">
                                    <Button variant="ghost" size="sm" className="h-8 text-xs font-bold text-indigo-600" onClick={() => onEdit(u)}>Edit</Button>
                                    <Button variant="ghost" size="sm" className="h-8 text-xs font-bold text-red-500" onClick={() => onDelete(u.id, u.name)}>Hapus</Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
);

// --- MAIN COMPONENT ---

export default function PenggunaPage() {
    const { users, addUser, updateUser, deleteUser, isMounted } = usePenelitiAhli();
    const [searchTerm, setSearchTerm] = useState("");
    const [newUser, setNewUser] = useState({ name: "", email: "", role: "user" });
    const [editingUser, setEditingUser] = useState(null);

    // Filter Logic
    const filteredUsers = users.filter(u => 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        u.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Handlers
    const handleAdd = (e) => {
        e.preventDefault();
        if (!newUser.name || !newUser.email) return;
        addUser(newUser);
        setNewUser({ name: "", email: "", role: "user" });
        toast(`${newUser.name} berhasil ditambahkan!`, "success");
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        if (!editingUser) return;
        updateUser(editingUser.id, editingUser);
        toast(`Data ${editingUser.name} diperbarui!`, "success");
        setEditingUser(null);
    };

    if (!isMounted) return (
        <div className="space-y-8 animate-pulse">
            <div className="h-10 w-64 bg-slate-100 rounded-lg" />
            <div className="h-32 bg-slate-100 rounded-2xl" />
            <div className="h-64 bg-slate-100 rounded-2xl" />
        </div>
    );

    return (
        <div className="space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h2 className="text-3xl font-extrabold tracking-tight">Manajemen Pengguna</h2>
                    <p className="text-muted-foreground italic text-sm">Kelola hak akses dan profil peneliti sistem R-Count.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 opacity-50" />
                        <Input placeholder="Cari peneliti..." className="pl-9 h-11" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    </div>
                    <ExportButton 
                        data={users} 
                        filename="daftar-pengguna-peneliti"
                        mapping={u => ({ Nama: u.name, Email: u.email, Role: u.role, Status: 'Aktif' })}
                    />
                </div>
            </header>

            <UserForm 
                user={editingUser || newUser} 
                setUser={editingUser ? setEditingUser : setNewUser} 
                onSubmit={editingUser ? handleUpdate : handleAdd} 
                isEditing={!!editingUser}
                onCancel={() => setEditingUser(null)}
            />

            <UserTable 
                users={filteredUsers} 
                onEdit={setEditingUser} 
                onDelete={(id, name) => { deleteUser(id); toast(`${name} dihapus.`, "info"); }} 
            />
        </div>
    );
}
