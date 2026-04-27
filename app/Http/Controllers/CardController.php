<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Inertia\Inertia;
use App\Models\Card;

class CardController extends Controller
{
    public function dashboardIndex()
    {
        $user = auth()->user();
        $cards = $user ? $user->cards()->latest()->get() : collect([]);
        $totalValue = $user ? $user->cards()->sum('price') : 0;

        return Inertia::render('DashboardOverview', [
            'cards' => $cards,
            'totalValue' => $totalValue,
        ]);
    }

    public function buyerDashboardIndex()
    {
        $user = auth()->user();
        $cards = $user ? $user->cards()->latest()->get() : collect([]);
        $totalValue = $user ? $user->cards()->sum('price') : 0;

        return Inertia::render('User/Dashboard', [
            'cards' => $cards,
            'totalValue' => $totalValue,
        ]);
    }

    public function inventoryIndex()
    {
        $user = auth()->user();
        $cards = $user ? $user->cards()->latest()->get() : collect([]);

        return Inertia::render('Inventory', [
            'cards' => $cards
        ]);
    }

    public function marketIndex()
    {
        $cards = Card::latest()->get();
        return Inertia::render('User/Marketplace', [
            'cards' => $cards
        ]);
    }

    public function show($id)
    {
        $card = Card::findOrFail($id);
        $similarCards = Card::where('id', '!=', $id)
            ->where(function ($q) use ($card) {
                $q->where('game_type', $card->game_type)
                  ->orWhere('rarity', $card->rarity);
            })
            ->latest()
            ->take(4)
            ->get();

        return Inertia::render('User/ProductDetail', [
            'card' => $card,
            'similarCards' => $similarCards,
        ]);
    }

    public function store(\Illuminate\Http\Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'game_type' => 'nullable|string|max:255',
            'set_name' => 'nullable|string|max:255',
            'rarity' => 'nullable|string|max:255',
            'condition' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $validated['user_id'] = auth()->id();

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('cards', 'public');
            $validated['image_url'] = '/storage/' . $path;
        }

        unset($validated['image']);
        
        Card::create($validated);

        return redirect()->back()->with('message', 'Kartu berhasil ditambahkan!');
    }

    public function update(\Illuminate\Http\Request $request, $id)
    {
        $card = Card::findOrFail($id);
        
        // Pastikan hanya pemilik yang bisa mengedit
        if ($card->user_id !== auth()->id()) {
            abort(403, 'Unauthorized action.');
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'game_type' => 'nullable|string|max:255',
            'set_name' => 'nullable|string|max:255',
            'rarity' => 'nullable|string|max:255',
            'condition' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            // Opsional: Hapus gambar lama jika ada Storage::delete()
            $path = $request->file('image')->store('cards', 'public');
            $validated['image_url'] = '/storage/' . $path;
        }

        unset($validated['image']);
        
        $card->update($validated);

        return redirect()->back()->with('message', 'Kartu berhasil diperbarui!');
    }

    public function destroy($id)
    {
        $card = Card::findOrFail($id);

        if ($card->user_id !== auth()->id()) {
            abort(403, 'Unauthorized action.');
        }

        $card->delete();

        return redirect()->back()->with('message', 'Kartu berhasil dihapus permanen!');
    }
}
