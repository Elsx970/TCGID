import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import CollectorLayout from '../layouts/collector-layout';

export default function Cart({ cartItems = [] }: any) {
    const handleUpdateQuantity = (id: number, currentQty: number, delta: number) => {
        const newQty = currentQty + delta;
        if (newQty < 1) {
            handleRemoveItem(id);
            return;
        }
        router.put(`/cart/${id}`, { quantity: newQty }, { preserveScroll: true });
    };

    const handleRemoveItem = (id: number) => {
        if (confirm('Hapus item ini dari keranjang?')) {
            router.delete(`/cart/${id}`, { preserveScroll: true });
        }
    };

    const handleCheckout = () => {
        router.post('/cart/checkout');
    };

    // Kalkulasi Total
    const totalItems = cartItems.reduce((acc: number, item: any) => acc + item.quantity, 0);
    const totalPrice = cartItems.reduce((acc: number, item: any) => acc + (item.card.price * item.quantity), 0);

    return (
        <CollectorLayout>
            <Head title="Keranjang - TCG ID" />

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-2 uppercase">Keranjang Saya</h1>
                    <p className="text-slate-500 text-lg">Periksa kembali kartu incaran Anda sebelum checkout.</p>
                </div>
            </div>

            {cartItems.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Cart Items List */}
                    <div className="lg:col-span-8 flex flex-col gap-4">
                        {cartItems.map((item: any) => (
                            <div key={item.id} className="bg-[#1a2228] border border-white/5 rounded-2xl p-4 flex gap-6 items-center flex-col sm:flex-row shadow-lg">
                                {/* Image Placeholder/Real Image */}
                                <div className="w-24 h-32 bg-[#0c141b] rounded-xl border border-white/10 flex-shrink-0 flex items-center justify-center overflow-hidden">
                                    {item.card.image_url ? (
                                        <img src={item.card.image_url} alt={item.card.name} className="w-full h-full object-contain" />
                                    ) : (
                                        <span className="material-symbols-outlined text-3xl text-slate-600">style</span>
                                    )}
                                </div>

                                {/* Details */}
                                <div className="flex-1 flex flex-col self-stretch justify-center">
                                    <div className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-1">{item.card.set_name || 'TCG Card'}</div>
                                    <h3 className="text-xl font-black text-white leading-tight mb-2">{item.card.name}</h3>
                                    <div className="flex gap-4 text-xs font-bold text-slate-400">
                                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">stars</span>{item.card.rarity}</span>
                                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">sell</span>{item.card.condition}</span>
                                    </div>
                                    <div className="mt-4 text-sm text-slate-500 uppercase tracking-widest font-bold">
                                        Seller: <span className="text-white">{item.card.user?.name || 'Kolektor Rahasia'}</span>
                                    </div>
                                </div>

                                {/* Pricing & Actions */}
                                <div className="flex flex-col items-center sm:items-end justify-between self-stretch sm:w-48 gap-4 border-t sm:border-t-0 sm:border-l border-white/5 pt-4 sm:pt-0 sm:pl-6">
                                    <div className="text-right">
                                        <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Harga Satuan</div>
                                        <div className="text-lg font-black text-white">Rp {Number(item.card.price).toLocaleString('id-ID')}</div>
                                    </div>
                                    
                                    <div className="flex items-center gap-3">
                                        {/* Qty Controls */}
                                        <div className="flex items-center bg-[#0c141b] border border-white/10 rounded-lg overflow-hidden">
                                            <button 
                                                onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                                                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">remove</span>
                                            </button>
                                            <div className="w-10 text-center text-sm font-bold text-white">{item.quantity}</div>
                                            <button 
                                                onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                                                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                                            >
                                                <span className="material-symbols-outlined text-[18px]">add</span>
                                            </button>
                                        </div>
                                        
                                        {/* Remove Button */}
                                        <button 
                                            onClick={() => handleRemoveItem(item.id)}
                                            className="w-10 h-10 flex items-center justify-center rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-[20px]">delete</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary Widget */}
                    <div className="lg:col-span-4 sticky top-28 bg-[#1a2228] border border-white/5 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                        <h3 className="text-lg font-black text-white uppercase tracking-widest mb-6 border-b border-white/5 pb-4">Ringkasan Belanja</h3>
                        
                        <div className="space-y-4 text-sm font-bold text-slate-400 mb-6">
                            <div className="flex justify-between">
                                <span>Total Barang</span>
                                <span className="text-white">{totalItems} item</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span className="text-white">Rp {totalPrice.toLocaleString('id-ID')}</span>
                            </div>
                            <div className="flex justify-between text-[#00e5ff]">
                                <span>Biaya Layanan</span>
                                <span>Gratis</span>
                            </div>
                        </div>

                        <div className="border-t border-white/5 pt-6 mb-8">
                            <div className="flex justify-between items-end">
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Bayar</span>
                                <span className="text-3xl font-black text-white tracking-tighter">Rp {totalPrice.toLocaleString('id-ID')}</span>
                            </div>
                        </div>

                        <button 
                            onClick={handleCheckout}
                            className="w-full py-4 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-[#0c141b] rounded-xl font-black uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(245,158,11,0.2)]"
                        >
                            <span className="material-symbols-outlined">payments</span>
                            Checkout Pembayaran
                        </button>
                        
                        <p className="text-center text-[10px] text-slate-500 mt-4 uppercase tracking-widest font-bold">Dilindungi oleh TCG ID Protection</p>
                    </div>
                </div>
            ) : (
                <div className="py-32 flex flex-col items-center justify-center text-slate-500 bg-[#1a2228] rounded-3xl border border-white/5">
                    <div className="w-24 h-24 bg-[#00e5ff]/5 rounded-full flex items-center justify-center mb-6">
                        <span className="material-symbols-outlined text-6xl text-[#00e5ff] opacity-40">remove_shopping_cart</span>
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Keranjang Kosong</h3>
                    <p className="text-base text-center max-w-md opacity-60 px-6 font-medium">
                        Anda belum memasukkan kartu apapun ke dalam keranjang belanja.
                    </p>
                    <Link href="/buyer/marketplace" className="mt-8 px-8 py-4 bg-[#00e5ff] text-[#0c141b] font-black rounded-full text-sm uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-2">
                        <span className="material-symbols-outlined">shopping_cart</span>
                        Eksplorasi Katalog
                    </Link>
                </div>
            )}
        </CollectorLayout>
    );
}
