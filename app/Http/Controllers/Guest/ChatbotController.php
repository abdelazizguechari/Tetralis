<?php

declare(strict_types=1);

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\AIConversation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ChatbotController extends Controller
{
    public function message(Request $request): JsonResponse
    {
        $request->validate([
            'message' => 'required|string|max:1000',
            'session_id' => 'nullable|string|max:100',
        ]);

        $sessionId = $request->input('session_id', Str::uuid()->toString());

        // Phase 3: wire up Claude API via ChatbotService
        // For now, return a placeholder response
        $conversation = AIConversation::firstOrCreate(
            ['session_id' => $sessionId],
            ['context_type' => 'general', 'messages' => []]
        );

        $conversation->appendMessage('user', $request->input('message'));
        $response = "Bonjour ! Je suis Tet, l'assistant IA de Tetralis. Je serai pleinement opérationnel en Phase 3. Pour l'instant, contactez-nous sur hello@tetralis.dz.";
        $conversation->appendMessage('assistant', $response);

        return response()->json([
            'reply' => $response,
            'session_id' => $sessionId,
        ]);
    }

    public function stream(Request $request): \Symfony\Component\HttpFoundation\StreamedResponse
    {
        // Phase 3: streaming SSE implementation
        return response()->stream(function (): void {
            echo "data: {\"done\": true}\n\n";
            ob_flush();
            flush();
        }, 200, [
            'Content-Type' => 'text/event-stream',
            'Cache-Control' => 'no-cache',
            'X-Accel-Buffering' => 'no',
        ]);
    }
}
