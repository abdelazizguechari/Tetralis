<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Plan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PlanController extends Controller
{
    public function index(): Response
    {
        $plans = Plan::ordered()->get();
        return Inertia::render('Admin/Plans/Index', compact('plans'));
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Plans/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|unique:plans,slug',
            'tagline' => 'required|string|max:255',
            'price_dzd' => 'required|numeric|min:0',
            'price_eur' => 'required|numeric|min:0',
            'billing_cycle' => 'required|in:once,monthly,quarterly,yearly',
            'features' => 'nullable|array',
            'limits' => 'nullable|array',
            'highlight_color' => 'nullable|string|max:7',
            'is_popular' => 'boolean',
        ]);

        Plan::create($validated);
        return redirect()->route('admin.plans.index')->with('success', 'Plan créé.');
    }

    public function edit(Plan $plan): Response
    {
        return Inertia::render('Admin/Plans/Edit', compact('plan'));
    }

    public function update(Request $request, Plan $plan): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'tagline' => 'required|string|max:255',
            'price_dzd' => 'required|numeric|min:0',
            'price_eur' => 'required|numeric|min:0',
            'billing_cycle' => 'required|in:once,monthly,quarterly,yearly',
            'features' => 'nullable|array',
            'limits' => 'nullable|array',
            'highlight_color' => 'nullable|string|max:7',
            'is_popular' => 'boolean',
        ]);

        $plan->update($validated);
        return back()->with('success', 'Plan mis à jour.');
    }

    public function destroy(Plan $plan): RedirectResponse
    {
        $plan->delete();
        return redirect()->route('admin.plans.index')->with('success', 'Plan supprimé.');
    }

    public function toggle(Plan $plan): RedirectResponse
    {
        $plan->update(['is_active' => ! $plan->is_active]);
        return back()->with('success', $plan->is_active ? 'Plan activé.' : 'Plan désactivé.');
    }
}
