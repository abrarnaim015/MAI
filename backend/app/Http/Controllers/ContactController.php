<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    /**
     * Store a newly created contact in storage.
     *
     * POST /api/contacts
     */
    public function store(StoreContactRequest $request): JsonResponse
    {
        // All input is already validated at this point.
        $contact = Contact::create($request->only([
            'name',
            'email',
            'phone',
            'message',
            // Honeypot is stored optionally for basic observability, but not required.
            'honeypot',
        ]));

        return response()->json([
            'status' => 'success',
            'contact_id' => $contact->id,
            'message' => 'Contact submitted successfully',
        ], 201);
    }
}

