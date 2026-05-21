<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    // GET USERS
    public function index()
    {
        return User::with([
            'roles',
            'permissions',
        ])
            ->latest()
            ->get();
    }

    // CREATE USER
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
            'role' => 'nullable|exists:roles,name',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make(
                $request->password
            ),
        ]);

        if ($request->filled('role')) {
            $user->assignRole($request->role);
        }

        return response()->json([
            'message' => 'User created successfully'
        ]);
    }

    // UPDATE USER
    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'password' => 'nullable|min:6',
        ]);

        $data = [
            'name' => $request->name,
            'email' => $request->email,
        ];

        if ($request->filled('password')) {
            $data['password'] = Hash::make(
                $request->password
            );
        }

        $user->update($data);

        return response()->json([
            'message' => 'User updated'
        ]);
    }

    // UPDATE USER ROLES
    public function updateRoles(Request $request, $id)
    {
        $request->validate([
            'roles' => 'array',
            'roles.*' => [
                Rule::exists('roles', 'name')
                    ->where('guard_name', 'web'),
            ],
        ]);

        $user = User::findOrFail($id);

        $user->syncRoles(
            $request->roles ?? []
        );

        return response()->json([
            'message' => 'Roles updated'
        ]);
    }

    // UPDATE USER DIRECT PERMISSIONS
    public function updatePermissions(Request $request, $id)
    {
        $request->validate([
            'permissions' => 'array',
            'permissions.*' => [
                Rule::exists('permissions', 'name')
                    ->where('guard_name', 'web'),
            ],
        ]);

        $user = User::findOrFail($id);

        $user->syncPermissions(
            $request->permissions ?? []
        );

        return response()->json([
            'message' => 'Permissions updated'
        ]);
    }

    // DELETE USER
    public function destroy(Request $request, $id)
    {
        $user = User::findOrFail($id);

        if ((int) $request->user()->id === (int) $user->id) {
            return response()->json([
                'message' => 'You cannot delete your own account'
            ], 403);
        }

        if (
            $user->hasRole('ADMIN') &&
            User::role('ADMIN')->count() <= 1
        ) {
            return response()->json([
                'message' => 'At least one admin account is required'
            ], 403);
        }

        $user->delete();

        return response()->json([
            'message' => 'User deleted'
        ]);
    }
}
