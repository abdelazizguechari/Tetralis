<?php

declare(strict_types=1);

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class LeadController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'client_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:30',
            'company' => 'nullable|string|max:255',
            'project_type' => 'required|array|min:1',
            'project_description' => 'required|string|min:20|max:3000',
            'budget_range' => 'required|in:<50k,50k-200k,200k-500k,500k+',
            'timeline' => 'required|in:urgent,1month,3months,flexible',
            'plan_id' => 'nullable|exists:plans,id',
            'source' => 'nullable|in:configurator,chat,referral,direct',
        ]);

        $lead = Lead::create([
            ...$validated,
            'source' => $validated['source'] ?? 'direct',
            'status' => 'new',
        ]);

        // Fire event for real-time notification (Phase 4)
        // event(new \App\Events\NewLeadReceived($lead));

        return redirect()->route('configurator')
            ->with('success', 'Votre demande a été envoyée ! Nous vous contacterons dans les 24h.');
    }
}
