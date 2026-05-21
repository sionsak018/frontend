<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class PermissionController extends Controller
{
    private const GUARD_NAME = 'web';

    public function index()
    {
        return Permission::latest()->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|unique:permissions,name,NULL,id,guard_name,' . self::GUARD_NAME
        ]);

        $permission = Permission::create([
            'name' => $request->name,
            'guard_name' => self::GUARD_NAME,
        ]);

        return response()->json([
            'message' => 'Permission created',
            'permission' => $permission
        ]);
    }

    public function update(Request $request, $id)
    {
        $permission = Permission::findOrFail($id);

        $request->validate([
            'name' => 'required|unique:permissions,name,' . $permission->id . ',id,guard_name,' . $permission->guard_name,
        ]);

        $permission->update([
            'name' => $request->name
        ]);

        return response()->json([
            'message' => 'Permission updated',
            'permission' => $permission
        ]);
    }

    public function destroy($id)
    {
        $permission = Permission::findOrFail($id);

        DB::table('role_has_permissions')
            ->where('permission_id', $permission->id)
            ->delete();

        DB::table('model_has_permissions')
            ->where('permission_id', $permission->id)
            ->delete();

        Permission::withoutEvents(function () use ($permission) {
            $permission->delete();
        });

        app(PermissionRegistrar::class)
            ->forgetCachedPermissions();

        return response()->json([
            'message' => 'Permission deleted'
        ]);
    }
}
