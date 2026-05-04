<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    public function index(): Response
    {
        $articles = Article::with('author')->latest('published_at')->paginate(15);
        return Inertia::render('Admin/Articles/Index', compact('articles'));
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Articles/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'required|string|max:500',
            'content' => 'required|string',
            'category' => 'required|in:tech,design,business,tutorial,news',
            'is_featured' => 'boolean',
        ]);

        $article = Article::create([...$validated, 'author_id' => auth()->id()]);
        return redirect()->route('admin.articles.edit', $article)->with('success', 'Article créé.');
    }

    public function edit(Article $article): Response
    {
        return Inertia::render('Admin/Articles/Edit', compact('article'));
    }

    public function update(Request $request, Article $article): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'required|string|max:500',
            'content' => 'required|string',
            'category' => 'required|in:tech,design,business,tutorial,news',
            'is_featured' => 'boolean',
        ]);

        $article->update($validated);
        return back()->with('success', 'Article mis à jour.');
    }

    public function destroy(Article $article): RedirectResponse
    {
        $article->delete();
        return redirect()->route('admin.articles.index')->with('success', 'Article supprimé.');
    }

    public function publish(Article $article): RedirectResponse
    {
        $article->update(['published_at' => now()]);
        return back()->with('success', 'Article publié.');
    }
}
