<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;

class StoreContactRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2'],
            'email' => ['required', 'email'],
            'phone' => ['required', 'string'],
            'message' => ['required', 'string'],

            // Honeypot field – should remain empty for legitimate users.
            'honeypot' => ['nullable', 'string'],
        ];
    }

    /**
     * Configure the validator instance.
     *
     * We use a simple honeypot field as anti-spam: if bots fill this field,
     * we fail the request early without doing any work.
     */
    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            if (! empty($this->input('honeypot'))) {
                $validator->errors()->add('honeypot', 'Spam detected.');
            }
        });
    }

    /**
     * Handle a failed validation attempt.
     *
     * We override this to enforce a consistent JSON error shape.
     */
    protected function failedValidation(Validator $validator): void
    {
        $response = response()->json([
            'status' => 'error',
            'errors' => $validator->errors(),
        ], 422);

        throw new HttpResponseException($response);
    }
}

