import React from 'react';
import { Head, Link } from '@inertiajs/react';
import CollectorLayout from '../../layouts/collector-layout';

export default function Marketplace({ cards }: any) {
    return (
        <CollectorLayout>
            <Head title="Marketplace - TCG ID" />
            
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-white/5">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 mb-4">
                        <span className="material-symbols-outlined text-amber-500 text-xs">storefront</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">Katalog Global</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-2 uppercase font-serif italic">Pasar Penjualan.</h1>
                    <p className="text-slate-400 text-lg">Eksplorasi dan buru kartu langka impian Anda dari kotak kolektor lain.</p>
                </div>
                <div className="flex gap-4">
                    <button className="h-12 px-6 rounded-full border border-white/10 text-slate-300 font-bold hover:bg-white/5 transition-all flex items-center gap-2 uppercase text-xs tracking-widest">
                        <span className="material-symbols-outlined text-sm">filter_list</span>
                        Filter
                    </button>
                    <button className="h-12 px-6 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black font-black shadow-lg shadow-orange-500/20 hover:scale-105 transition-all flex items-center gap-2 uppercase text-xs tracking-widest">
                        <span className="material-symbols-outlined text-sm">sort</span>
                        Terbaru
                    </button>
                </div>
            </div>

            {/* Content Display: Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {cards && cards.length > 0 ? cards.map((card: any) => (
                    <Link 
                        key={card.id} 
                        href={`/buyer/product/${card.id}`}
                        className="bg-white/[0.02] border border-white/5 rounded-[2rem] overflow-hidden hover:shadow-[0_20px_40px_rgba(245,158,11,0.1)] hover:border-amber-500/30 hover:-translate-y-2 transition-all duration-300 group flex flex-col"
                    >
                        {/* Image Showcase */}
                        <div className="relative aspect-[3/4] bg-gradient-to-b from-[#0a0d13] to-[#05070a] flex items-center justify-center p-6 border-b border-white/5">
                            {/* Decorative background glow on hover */}
                            <div className="absolute inset-0 bg-amber-500/20 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {card.image_url ? (
                                <img src={card.image_url} alt={card.name} className={`w-full h-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[-2deg] relative z-10 ${card.stock < 1 ? 'grayscale opacity-60' : ''}`} />
                            ) : (
                                <div className="w-40 md:w-48 aspect-[2.5/3.5] bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-2xl flex flex-col items-center justify-center border-4 border-slate-700/50 transform group-hover:rotate-y-12 transition-transform duration-500 relative z-10">
                                    <span className="material-symbols-outlined text-5xl text-slate-600 mb-2">style</span>
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{card.game_type || 'CARD'}</span>
                                </div>
                            )}
                            
                            {/* Rarity & Condition Badges */}
                            <div className="absolute top-4 inset-x-4 flex justify-between z-20">
                                {card.stock < 1 ? (
                                    <div className="px-3 py-1 bg-red-600/90 backdrop-blur-md rounded-full text-white text-[10px] font-black tracking-widest uppercase shadow-lg">
                                        Sold Out
                                    </div>
                                ) : card.rarity ? (
                                    <div className="px-3 py-1 bg-gradient-to-r from-amber-500/90 to-orange-500/90 backdrop-blur-md rounded-full text-black text-[10px] font-black tracking-widest uppercase shadow-lg">
                                        {card.rarity}
                                    </div>
                                ) : <div />}
                                
                                <div className="flex items-center gap-1.5 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase border border-white/10 shadow-lg">
                                    <span className="material-symbols-outlined text-[12px] text-green-400">verified</span>
                                    {card.condition}
                                </div>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="p-6 flex flex-col flex-grow bg-gradient-to-b from-white/[0.02] to-transparent">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mb-1">{card.set_name || 'Set Tidak Diketahui'}</div>
                                    <h3 className="font-black text-lg text-white mb-1 group-hover:text-amber-400 transition-colors leading-tight">{card.name}</h3>
                                </div>
                            </div>
                            
                            <div className="mt-auto pt-4 border-t border-white/5 flex items-end justify-between">
                                <div>
                                    <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Harga Beli</div>
                                    <div className="text-xl font-black text-white group-hover:text-amber-400 transition-colors">Rp {Number(card.price).toLocaleString('id-ID')}</div>
                                </div>
                                <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all bg-[#0a0d13] ${card.stock < 1 ? 'border-red-500/20 text-red-500/50' : 'border-white/10 group-hover:bg-amber-500 group-hover:border-amber-500 text-slate-400 group-hover:text-black'}`}>
                                    <span className="material-symbols-outlined text-sm font-black">{card.stock < 1 ? 'block' : 'shopping_cart'}</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                )) : (
                    <div className="col-span-full py-32 flex flex-col items-center justify-center text-slate-500 border border-dashed border-white/10 rounded-[3rem] bg-white/[0.01]">
                        <span className="material-symbols-outlined text-6xl mb-6 opacity-50 bg-white/5 w-24 h-24 rounded-full flex items-center justify-center">search_off</span>
                        <h3 className="text-2xl font-black text-white mb-3 font-serif italic">Pasar Sedang Kosong.</h3>
                        <p className="max-w-md text-center leading-relaxed">Belum ada penyortir atau penjual yang melepas kartu koleksinya di sini. Cek lagi nanti atau jadi yang pertama menjual!</p>
                    </div>
                )}
            </div>

            {/* Pagination Premium */}
            {cards && cards.length > 0 && (
                <div className="mt-16 flex justify-center">
                    <div className="flex gap-2 bg-white/[0.02] p-2 rounded-full border border-white/5">
                        <button className="px-5 py-2 rounded-full text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">Prev</button>
                        <button className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black font-black flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)]">1</button>
                        <button className="w-10 h-10 rounded-full text-slate-400 hover:bg-white/5 hover:text-white transition-colors font-bold">2</button>
                        <button className="w-10 h-10 rounded-full text-slate-400 hover:bg-white/5 hover:text-white transition-colors font-bold">3</button>
                        <button className="px-5 py-2 rounded-full text-slate-400 hover:bg-white/5 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">Next</button>
                    </div>
                </div>
            )}
        </CollectorLayout>
    );
}
