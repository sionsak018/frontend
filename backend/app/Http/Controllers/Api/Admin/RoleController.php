<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    private const GUARD_NAME = 'web';

    public function index()
    {
        return Role::with('permissions')
            ->latest()
            ->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:roles,name,NULL,id,guard_name,' . self::GUARD_NAME
        ]);

        $role = Role::create([
            'name' => strtoupper(
                $request->name
            ),
            'guard_name' => self::GUARD_NAME,
        ]);

        return response()->json([
            'message' => 'Role created',
            'role' => $role
        ]);
    }

    public function update(Request $request, $id)
    {
        $role = Role::findOrFail($id);

        $request->validate([
            'name' => 'required|unique:roles,name,' . $role->id . ',id,guard_name,' . $role->guard_name,
        ]);

        $role->update([
            'name' => strtoupper(
                $request->name
            )
        ]);

        return response()->json([
            'message' => 'Role updated',
            'role' => $role
        ]);
    }

    public function destroy($id)
    {
        Role::findOrFail($id)->delete();

        return response()->json([
            'message' => 'Role deleted'
        ]);
    }
}
