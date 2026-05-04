<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Event;
use App\Models\Lead;
use App\Models\Project;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $stats = [
            'projects' => Project::count(),
            'published_projects' => Project::published()->count(),
            'leads' => Lead::count(),
            'new_leads' => Lead::new()->count(),
            'articles' => Article::published()->count(),
            'events' => Event::upcoming()->count(),
            'users' => User::count(),
        ];

        $recentLeads = Lead::with('plan', 'assignedUser')
            ->latest()
            ->take(5)
            ->get();

        $leadsByStatus = Lead::selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status');

        return Inertia::render('Admin/Dashboard/Index', compact('stats', 'recentLeads', 'leadsByStatus'));
    }
}
