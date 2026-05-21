<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PermissionSeeder extends Seeder
{
    private const GUARD_NAME = 'web';

    public function run(): void
    {
        $permissions = [
            'view-category',
            'create-category',
            'update-category',
            'delete-category',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => self::GUARD_NAME,
            ]);
        }

        Role::firstOrCreate([
            'name' => 'ADMIN',
            'guard_name' => self::GUARD_NAME,
        ])->givePermissionTo($permissions);
    }
}
