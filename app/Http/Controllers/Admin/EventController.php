<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EventController extends Controller
{
    public function index(): Response
    {
        $events = Event::orderBy('event_date')->paginate(15);
        return Inertia::render('Admin/Events/Index', compact('events'));
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Events/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'event_type' => 'required|in:webinar,workshop,conference,meetup,launch',
            'event_date' => 'required|date',
            'end_date' => 'nullable|date|after:event_date',
            'location' => 'nullable|string|max:255',
            'meeting_link' => 'nullable|url|max:500',
            'max_attendees' => 'nullable|integer|min:1',
            'is_free' => 'boolean',
            'price_dzd' => 'nullable|numeric|min:0',
        ]);

        Event::create($validated);
        return redirect()->route('admin.events.index')->with('success', 'Événement créé.');
    }

    public function edit(Event $event): Response
    {
        return Inertia::render('Admin/Events/Edit', compact('event'));
    }

    public function update(Request $request, Event $event): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'event_type' => 'required|in:webinar,workshop,conference,meetup,launch',
            'event_date' => 'required|date',
            'status' => 'required|in:upcoming,live,completed,cancelled',
        ]);

        $event->update($validated);
        return back()->with('success', 'Événement mis à jour.');
    }

    public function destroy(Event $event): RedirectResponse
    {
        $event->delete();
        return redirect()->route('admin.events.index')->with('success', 'Événement supprimé.');
    }

    public function registrations(Event $event): Response
    {
        $registrations = $event->registrations()->with('user')->paginate(30);
        return Inertia::render('Admin/Events/Registrations', compact('event', 'registrations'));
    }
}
