<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Role;

class RolePermissionController extends Controller
{
    private const GUARD_NAME = 'web';

    public function update(Request $request, $id)
    {
        $request->validate([
            'permissions' => 'array',
            'permissions.*' => [
                Rule::exists('permissions', 'name')
                    ->where('guard_name', self::GUARD_NAME),
            ],
        ]);

        $role = Role::findById(
            $id,
            self::GUARD_NAME
        );

        $role->syncPermissions(
            $request->permissions ?? []
        );

        return response()->json([
            'message' => 'Permissions updated'
        ]);
    }
}
