<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AiController extends Controller
{
    public function generate(Request $request)
    {
        $prompt = $request->input('prompt');
        $model = $request->input('model', 'gemini-2.5-flash'); // Default model if not provided 

        // Here you would integrate with the AI service to generate a response
        if (!$prompt) {
            return response()->json([
                'error' => 'Prompt is required'
            ], 400);
        }

        try {
            $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . $model . ':generateContent?key=' . env('GEMINI_API_KEY');

            $response = Http::post($url, [
                'contents' => [
                    ['parts' => [['text' => $prompt]]]
                ]
            ]);
            if ($response->failed()) {
                return response()->json([
                    'error' => 'Failed to get response from AI service',
                    'details' => $response->body()
                ], 500);
            }

            $data = $response->json();
            $generatedText = $data['candidates'][0]['content']['parts'][0]['text'] ?? 'No response';
            return response()->json([
                'data' => $generatedText
            ]);
        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to generate AI response',
                'details' => $e->getMessage()
            ], 500);
        }
    }
}
