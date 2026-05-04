<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(): Response
    {
        $users = User::with('roles')->latest()->paginate(20);
        return Inertia::render('Admin/Users/Index', compact('users'));
    }

    public function show(User $user): Response
    {
        $user->load('roles', 'leads', 'articles');
        return Inertia::render('Admin/Users/Show', compact('user'));
    }

    public function edit(User $user): Response
    {
        $user->load('roles');
        return Inertia::render('Admin/Users/Edit', compact('user'));
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'locale' => 'required|in:en,fr,ar',
            'role' => 'required|in:Admin,Manager,Client,Partner',
        ]);

        $user->update(['name' => $validated['name'], 'locale' => $validated['locale']]);
        $user->syncRoles([$validated['role']]);

        return back()->with('success', 'Utilisateur mis à jour.');
    }

    public function destroy(User $user): RedirectResponse
    {
        if ($user->id === auth()->id()) {
            return back()->with('error', 'Vous ne pouvez pas supprimer votre propre compte.');
        }
        $user->delete();
        return redirect()->route('admin.users.index')->with('success', 'Utilisateur supprimé.');
    }
}
