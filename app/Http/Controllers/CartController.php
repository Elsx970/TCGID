<?php

namespace App\Http\Controllers;

use App\Models\Card;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $cartItems = CartItem::where('user_id', Auth::id())
            ->with(['card.user'])
            ->latest()
            ->get();

        return Inertia::render('Cart', [
            'cartItems' => $cartItems
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'card_id' => 'required|exists:cards,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $card = Card::findOrFail($request->card_id);

        if ($card->stock < $request->quantity) {
            return back()->with('error', 'Stok tidak mencukupi');
        }

        $cartItem = CartItem::where('user_id', Auth::id())
            ->where('card_id', $card->id)
            ->first();

        if ($cartItem) {
            $newQuantity = $cartItem->quantity + $request->quantity;
            if ($card->stock < $newQuantity) {
                return back()->with('error', 'Stok tidak mencukupi untuk penambahan ini');
            }
            $cartItem->update(['quantity' => $newQuantity]);
        } else {
            CartItem::create([
                'user_id' => Auth::id(),
                'card_id' => $card->id,
                'quantity' => $request->quantity,
            ]);
        }

        return redirect()->route('cart.index')->with('success', 'Berhasil ditambahkan ke keranjang');
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $cartItem = CartItem::where('user_id', Auth::id())->findOrFail($id);
        $card = $cartItem->card;

        if ($card->stock < $request->quantity) {
            return back()->with('error', 'Stok tidak mencukupi');
        }

        $cartItem->update(['quantity' => $request->quantity]);

        return back()->with('success', 'Kuantitas diperbarui');
    }

    public function destroy($id)
    {
        $cartItem = CartItem::where('user_id', Auth::id())->findOrFail($id);
        $cartItem->delete();

        return back()->with('success', 'Barang dihapus dari keranjang');
    }

    public function checkout()
    {
        $cartItems = CartItem::where('user_id', Auth::id())
            ->with('card')
            ->get();

        if ($cartItems->isEmpty()) {
            return back()->with('error', 'Keranjang Anda kosong');
        }

        DB::beginTransaction();
        try {
            $totalPrice = 0;
            foreach ($cartItems as $item) {
                if ($item->card->stock < $item->quantity) {
                    throw new \Exception('Stok kartu ' . $item->card->name . ' tidak mencukupi.');
                }
                $totalPrice += ($item->card->price * $item->quantity);
            }

            $order = Order::create([
                'user_id' => Auth::id(),
                'total_price' => $totalPrice,
                'status' => 'pending',
            ]);

            foreach ($cartItems as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'card_id' => $item->card_id,
                    'seller_id' => $item->card->user_id,
                    'price' => $item->card->price,
                    'quantity' => $item->quantity,
                ]);

                // Kurangi stok
                $item->card->decrement('stock', $item->quantity);
            }

            // Bersihkan keranjang
            CartItem::where('user_id', Auth::id())->delete();

            DB::commit();

            return redirect()->route('orders')->with('success', 'Pesanan berhasil dibuat!');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', $e->getMessage());
        }
    }
}
