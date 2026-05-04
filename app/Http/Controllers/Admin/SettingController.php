<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function index(): Response
    {
        $settings = Setting::all()->groupBy('group');
        return Inertia::render('Admin/Settings/Index', compact('settings'));
    }

    public function update(Request $request): RedirectResponse
    {
        $request->validate(['settings' => 'required|array']);

        foreach ($request->input('settings') as $group => $keys) {
            foreach ($keys as $key => $value) {
                Setting::set((string) $group, (string) $key, $value);
            }
        }

        return back()->with('success', 'Paramètres enregistrés.');
    }
}
