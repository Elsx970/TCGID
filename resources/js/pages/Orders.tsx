import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import TcgLayout from '../layouts/tcg-layout';
import CollectorLayout from '../layouts/collector-layout';

export default function Orders({ orders = [], stats = { pending: 0, processing: 0, shipped: 0, completed: 0 } }: any) {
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
                    { label: 'Pending', value: stats.pending, color: 'text-amber-400', icon: 'schedule' },
                    { label: 'Processing', value: stats.processing, color: 'text-blue-400', icon: 'sync' },
                    { label: 'Shipped', value: stats.shipped, color: 'text-purple-400', icon: 'local_shipping' },
                    { label: 'Completed', value: stats.completed, color: 'text-green-400', icon: 'check_circle' },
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

            {/* Dynamic Table or Empty State Container */}
            <div className="bg-[#1a2228] rounded-2xl border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/2">
                    <h3 className="font-bold text-white uppercase text-xs tracking-widest">Daftar Pesanan Terbaru</h3>
                    <div className="relative">
                        <input type="text" placeholder="Cari ID Pesanan..." className="bg-black/20 border-none rounded-lg px-4 py-1.5 text-xs text-white w-64 focus:ring-1 focus:ring-[#00e5ff]" />
                    </div>
                </div>
                
                {orders && orders.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/5 text-slate-500 text-[10px] uppercase tracking-widest">
                                    <th className="p-4 font-bold">Order ID</th>
                                    <th className="p-4 font-bold">{isAdmin ? 'Pembeli' : 'Produk'}</th>
                                    <th className="p-4 font-bold">Total</th>
                                    <th className="p-4 font-bold">Status</th>
                                    <th className="p-4 font-bold text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order: any) => (
                                    <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                                        <td className="p-4">
                                            <span className="text-[#00e5ff] font-bold text-sm">#{order.id.toString().padStart(6, '0')}</span>
                                            <div className="text-xs text-slate-500">{new Date(order.created_at).toLocaleDateString('id-ID')}</div>
                                        </td>
                                        <td className="p-4">
                                            {isAdmin ? (
                                                <div className="text-sm font-bold text-white flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-slate-500 text-lg">person</span>
                                                    {order.user?.name || 'User'}
                                                </div>
                                            ) : (
                                                <div className="flex flex-col gap-1">
                                                    {order.items?.map((item: any) => (
                                                        <div key={item.id} className="text-sm font-bold text-white flex items-center gap-2">
                                                            <span className="material-symbols-outlined text-amber-500 text-sm">style</span>
                                                            {item.card?.name}
                                                            <span className="text-xs text-slate-500">x{item.quantity}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            <div className="text-sm font-bold text-white">Rp {Number(order.total_price).toLocaleString('id-ID')}</div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                                                order.status === 'completed' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                                order.status === 'processing' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                                                order.status === 'shipped' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                                'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-bold text-white transition-all uppercase tracking-widest inline-flex items-center gap-2">
                                                Detail
                                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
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
                )}
            </div>
        </Layout>
    );
}
