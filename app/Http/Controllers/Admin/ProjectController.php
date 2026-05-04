<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        $projects = Project::withTrashed()->ordered()->with('media')->paginate(15);
        return Inertia::render('Admin/Projects/Index', compact('projects'));
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Projects/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'description' => 'required|string',
            'category' => 'required|in:web,mobile,design,seo,branding,automation',
            'tech_stack' => 'nullable|array',
            'results' => 'nullable|array',
            'client_name' => 'nullable|string|max:255',
            'is_featured' => 'boolean',
        ]);

        $project = Project::create($validated);

        return redirect()->route('admin.projects.edit', $project)->with('success', 'Projet créé avec succès.');
    }

    public function edit(Project $project): Response
    {
        return Inertia::render('Admin/Projects/Edit', compact('project'));
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'description' => 'required|string',
            'category' => 'required|in:web,mobile,design,seo,branding,automation',
            'tech_stack' => 'nullable|array',
            'results' => 'nullable|array',
            'client_name' => 'nullable|string|max:255',
            'is_featured' => 'boolean',
        ]);

        $project->update($validated);

        return back()->with('success', 'Projet mis à jour.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $project->delete();
        return redirect()->route('admin.projects.index')->with('success', 'Projet archivé.');
    }

    public function publish(Project $project): RedirectResponse
    {
        $project->update(['status' => 'published', 'published_at' => now()]);
        return back()->with('success', 'Projet publié.');
    }

    public function sort(Request $request, Project $project): RedirectResponse
    {
        $project->update(['sort_order' => $request->integer('sort_order')]);
        return back();
    }
}
