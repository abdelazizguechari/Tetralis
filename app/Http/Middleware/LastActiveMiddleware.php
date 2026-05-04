<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class LastActiveMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if (Auth::check()) {
            $user = Auth::user();
            // Only update DB every 5 minutes to avoid excessive writes
            if ($user->last_active_at === null || $user->last_active_at->diffInMinutes(now()) >= 5) {
                $user->updateQuietly(['last_active_at' => now()]);
            }
        }

        return $next($request);
    }
}
