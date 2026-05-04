<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LeadController extends Controller
{
    public function index(Request $request): Response
    {
        $leads = Lead::with('plan', 'assignedUser')
            ->when($request->query('status'), fn ($q, $s) => $q->byStatus($s))
            ->when($request->query('source'), fn ($q, $s) => $q->bySource($s))
            ->latest()
            ->paginate(20);

        $managers = User::role(['Admin', 'Manager'])->get(['id', 'name']);

        return Inertia::render('Admin/Leads/Index', compact('leads', 'managers'));
    }

    public function show(Lead $lead): Response
    {
        $lead->load('plan', 'assignedUser', 'aiConversations');
        return Inertia::render('Admin/Leads/Show', compact('lead'));
    }

    public function edit(Lead $lead): Response
    {
        $lead->load('plan', 'assignedUser');
        $managers = User::role(['Admin', 'Manager'])->get(['id', 'name']);
        return Inertia::render('Admin/Leads/Edit', compact('lead', 'managers'));
    }

    public function update(Request $request, Lead $lead): RedirectResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:new,contacted,qualified,proposal_sent,won,lost',
            'notes' => 'nullable|string',
            'assigned_to' => 'nullable|exists:users,id',
        ]);

        $lead->update($validated);
        return back()->with('success', 'Lead mis à jour.');
    }

    public function destroy(Lead $lead): RedirectResponse
    {
        $lead->delete();
        return redirect()->route('admin.leads.index')->with('success', 'Lead supprimé.');
    }

    public function updateStatus(Request $request, Lead $lead): RedirectResponse
    {
        $request->validate(['status' => 'required|in:new,contacted,qualified,proposal_sent,won,lost']);
        $lead->update(['status' => $request->input('status')]);
        return back()->with('success', 'Statut mis à jour.');
    }

    public function assign(Request $request, Lead $lead): RedirectResponse
    {
        $request->validate(['assigned_to' => 'required|exists:users,id']);
        $lead->update(['assigned_to' => $request->input('assigned_to')]);
        return back()->with('success', 'Lead assigné.');
    }
}
