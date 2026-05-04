<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class LocaleMiddleware
{
    private const SUPPORTED_LOCALES = ['en', 'fr', 'ar'];

    private const DEFAULT_LOCALE = 'fr'; // French default for Algeria

    public function handle(Request $request, Closure $next): Response
    {
        $locale = $this->resolveLocale($request);

        App::setLocale($locale);
        session(['locale' => $locale]);

        $isRTL = $locale === 'ar';
        View::share('isRTL', $isRTL);
        View::share('currentLocale', $locale);

        return $next($request);
    }

    private function resolveLocale(Request $request): string
    {
        // 1. Authenticated user preference
        if ($request->user()?->locale !== null
            && $this->isSupported($request->user()->locale)) {
            return $request->user()->locale;
        }

        // 2. URL query param (?lang=ar) — allows switching without login
        $queryLocale = $request->query('lang');
        if (is_string($queryLocale) && $this->isSupported($queryLocale)) {
            return $queryLocale;
        }

        // 3. Session
        $sessionLocale = session('locale');
        if (is_string($sessionLocale) && $this->isSupported($sessionLocale)) {
            return $sessionLocale;
        }

        // 4. Accept-Language header (browser preference)
        $preferred = $request->getPreferredLanguage(self::SUPPORTED_LOCALES);
        if ($preferred !== null && $this->isSupported($preferred)) {
            return $preferred;
        }

        return self::DEFAULT_LOCALE;
    }

    private function isSupported(string $locale): bool
    {
        return in_array($locale, self::SUPPORTED_LOCALES, true);
    }
}
