<?php

declare(strict_types=1);

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Event;
use App\Models\Plan;
use App\Models\Project;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicController extends Controller
{
    public function home(): Response
    {
        $featuredProjects = Project::published()->featured()->ordered()->with('media')->take(4)->get();
        $plans = Plan::active()->ordered()->get();
        $latestArticles = Article::published()->featured()->latest('published_at')->take(3)->with('author', 'media')->get();
        $upcomingEvents = Event::upcoming()->orderBy('event_date')->take(3)->get();

        return Inertia::render('Guest/Home', compact('featuredProjects', 'plans', 'latestArticles', 'upcomingEvents'));
    }

    public function projects(Request $request): Response
    {
        $category = $request->query('category');
        $query = Project::published()->ordered()->with('media');
        if ($category) {
            $query->byCategory($category);
        }
        $projects = $query->paginate(12);

        return Inertia::render('Guest/Projects', compact('projects', 'category'));
    }

    public function project(string $slug): Response
    {
        $project = Project::published()->where('slug', $slug)->with('media')->firstOrFail();
        $related = Project::published()->byCategory($project->category)->where('id', '!=', $project->id)->ordered()->take(3)->with('media')->get();

        return Inertia::render('Guest/ProjectDetail', compact('project', 'related'));
    }

    public function blog(Request $request): Response
    {
        $category = $request->query('category');
        $query = Article::published()->latest('published_at')->with('author', 'media');
        if ($category) {
            $query->byCategory($category);
        }
        $articles = $query->paginate(9);

        return Inertia::render('Guest/Blog', compact('articles', 'category'));
    }

    public function post(string $slug): Response
    {
        $article = Article::published()->where('slug', $slug)->with('author', 'media')->firstOrFail();
        $related = Article::published()->byCategory($article->category)->where('id', '!=', $article->id)->latest('published_at')->take(3)->with('author', 'media')->get();

        return Inertia::render('Guest/BlogPost', compact('article', 'related'));
    }

    public function events(): Response
    {
        $upcoming = Event::upcoming()->orderBy('event_date')->get();
        $past = Event::where('status', 'completed')->orderByDesc('event_date')->take(6)->get();

        return Inertia::render('Guest/Events', compact('upcoming', 'past'));
    }

    public function event(string $slug): Response
    {
        $event = Event::where('slug', $slug)->firstOrFail();

        return Inertia::render('Guest/EventDetail', compact('event'));
    }

    public function registerEvent(Request $request, Event $event): \Illuminate\Http\RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'phone' => 'nullable|string|max:30',
        ]);

        if (! $event->isRegistrationOpen()) {
            return back()->with('error', 'Les inscriptions pour cet événement sont fermées.');
        }

        $event->registrations()->create([
            ...$validated,
            'user_id' => auth()->id(),
            'status' => 'registered',
        ]);

        return back()->with('success', 'Inscription confirmée ! Vous recevrez un email de confirmation.');
    }

    public function configurator(): Response
    {
        $plans = Plan::active()->ordered()->get();

        return Inertia::render('Guest/Configurator', compact('plans'));
    }
}
