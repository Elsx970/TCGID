import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import TcgLayout from '../layouts/tcg-layout';
import CollectorLayout from '../layouts/collector-layout';

export default function Orders() {
    const { props } = usePage();
    const auth: any = props.auth;
    const isAdmin = auth?.user?.is_admin;

    // Tentukan layout berdasarkan role
    const Layout = isAdmin ? TcgLayout : CollectorLayout;

    return (
        <Layout>
            <Head title="Orders - TCG ID" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">Manajemen Pesanan</h1>
                    <p className="text-slate-500 text-lg">Kelola dan pantau seluruh transaksi Anda.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs font-bold hover:bg-white/10 transition-all uppercase tracking-widest">History</button>
                    <button className="px-5 py-2.5 bg-[#00e5ff] text-[#0c141b] rounded-xl text-xs font-bold hover:brightness-110 transition-all uppercase tracking-widest">Export Data</button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[
                    { label: 'Pending', value: '0', color: 'text-amber-400', icon: 'schedule' },
                    { label: 'Processing', value: '0', color: 'text-blue-400', icon: 'sync' },
                    { label: 'Shipped', value: '0', color: 'text-purple-400', icon: 'local_shipping' },
                    { label: 'Completed', value: '0', color: 'text-green-400', icon: 'check_circle' },
                ].map((stat, i) => (
                    <div key={i} className="bg-[#1a2228] p-6 rounded-2xl border border-white/5 flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className={`text-2xl font-black ${stat.color}`}>{stat.value}</h3>
                        </div>
                        <span className={`material-symbols-outlined ${stat.color} opacity-20 text-4xl`}>{stat.icon}</span>
                    </div>
                ))}
            </div>

            {/* Empty State / Table Container */}
            <div className="bg-[#1a2228] rounded-2xl border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/2">
                    <h3 className="font-bold text-white uppercase text-xs tracking-widest">Daftar Pesanan Terbaru</h3>
                    <div className="relative">
                        <input type="text" placeholder="Cari ID Pesanan..." className="bg-black/20 border-none rounded-lg px-4 py-1.5 text-xs text-white w-64 focus:ring-1 focus:ring-[#00e5ff]" />
                    </div>
                </div>
                <div className="py-32 flex flex-col items-center justify-center text-slate-500">
                    <div className="w-24 h-24 bg-[#00e5ff]/5 rounded-full flex items-center justify-center mb-6">
                        <span className="material-symbols-outlined text-6xl text-[#00e5ff] opacity-40">shopping_cart</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Belum Ada Pesanan</h3>
                    <p className="text-sm text-center max-w-md opacity-60 px-6">
                        {isAdmin 
                            ? "Pesanan dari pembeli akan muncul di sini setelah mereka melakukan pembelian kartu dari Marketplace Anda."
                            : "Riwayat pembelian kartu Anda akan ditampilkan di sini. Mulai belanja di Marketplace!"}
                    </p>
                    {!isAdmin && (
                        <Link href="/buyer/marketplace" className="mt-8 px-6 py-3 bg-[#00e5ff] text-[#0c141b] font-black rounded-xl text-xs uppercase tracking-widest hover:brightness-110 transition-all">
                            Mulai Belanja
                        </Link>
                    )}
                </div>
            </div>
        </Layout>
    );
}
