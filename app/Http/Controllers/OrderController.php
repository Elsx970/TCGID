<?php

namespace App\Http\Controllers;

use App\Models\Card;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        
        if ($user->is_admin) {
            // Admin/Seller: view orders where they are the seller in order_items
            $orders = Order::whereHas('items', function ($query) use ($user) {
                $query->where('seller_id', $user->id);
            })->with(['items' => function ($query) use ($user) {
                // Only load items belonging to this seller
                $query->where('seller_id', $user->id)->with('card');
            }, 'user'])->latest()->get();

            // Calculate stats based on items
            $stats = [
                'pending' => OrderItem::where('seller_id', $user->id)->whereHas('order', fn($q) => $q->where('status', 'pending'))->count(),
                'processing' => OrderItem::where('seller_id', $user->id)->whereHas('order', fn($q) => $q->where('status', 'processing'))->count(),
                'shipped' => OrderItem::where('seller_id', $user->id)->whereHas('order', fn($q) => $q->where('status', 'shipped'))->count(),
                'completed' => OrderItem::where('seller_id', $user->id)->whereHas('order', fn($q) => $q->where('status', 'completed'))->count(),
            ];
        } else {
            // Buyer: view their own purchases
            $orders = Order::where('user_id', $user->id)
                ->with(['items.card', 'items.seller'])
                ->latest()
                ->get();
                
            $stats = [
                'pending' => Order::where('user_id', $user->id)->where('status', 'pending')->count(),
                'processing' => Order::where('user_id', $user->id)->where('status', 'processing')->count(),
                'shipped' => Order::where('user_id', $user->id)->where('status', 'shipped')->count(),
                'completed' => Order::where('user_id', $user->id)->where('status', 'completed')->count(),
            ];
        }

        return Inertia::render('Orders', [
            'orders' => $orders,
            'stats' => $stats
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

        DB::beginTransaction();
        try {
            $order = Order::create([
                'user_id' => Auth::id(),
                'total_price' => $card->price * $request->quantity,
                'status' => 'pending',
            ]);

            OrderItem::create([
                'order_id' => $order->id,
                'card_id' => $card->id,
                'seller_id' => $card->user_id,
                'price' => $card->price,
                'quantity' => $request->quantity,
            ]);

            $card->decrement('stock', $request->quantity);

            DB::commit();

            return redirect()->route('orders')->with('success', 'Pesanan berhasil dibuat');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Terjadi kesalahan saat memproses pesanan.');
        }
    }

    public function analytics()
    {
        return Inertia::render('Analytics');
    }
}
