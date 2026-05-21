import {
  Pencil,
  Trash2,
  Shield,
  KeyRound,
} from "lucide-react";

export default function UserTable({
  users,
  onEdit,
  onDelete,
  onRole,
  onPermission,
}: any) {

  return (
    <div className="bg-white border rounded-2xl overflow-hidden">

      <table className="w-full">

        <thead className="bg-gray-50">

          <tr>

            <th className="p-4 text-left">
              ID
            </th>

            <th className="p-4 text-left">
              User
            </th>

            <th className="p-4 text-left">
              Roles
            </th>

            <th className="p-4 text-left">
              Permissions
            </th>

            <th className="p-4 text-right">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {users.map((user: any) => (

            <tr
              key={user.id}
              className="border-t"
            >

              <td className="p-4">
                #{user.id}
              </td>

              <td className="p-4">

                <div>

                  <p className="font-semibold">
                    {user.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    {user.email}
                  </p>

                </div>

              </td>

              <td className="p-4">

                <div className="flex flex-wrap gap-2">

                  {user.roles.map(
                    (role: any) => (

                      <span
                        key={role.id}
                        className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-xs"
                      >
                        {role.name}
                      </span>

                    )
                  )}

                </div>

              </td>

              <td className="p-4">

                <div className="flex flex-wrap gap-2">

                  {user.permissions?.map(
                    (permission: any) => (

                      <span
                        key={permission.id}
                        className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs"
                      >
                        {permission.name}
                      </span>

                    )
                  )}

                </div>

              </td>

              <td className="p-4">

                <div className="flex justify-end gap-2">

                  <button
                    onClick={() =>
                      onRole(user)
                    }
                    className="px-3 py-2 rounded-xl bg-indigo-600 text-white"
                  >

                    <Shield size={16} />

                  </button>

                  <button
                    onClick={() =>
                      onPermission(user)
                    }
                    className="px-3 py-2 rounded-xl bg-emerald-600 text-white"
                  >

                    <KeyRound size={16} />

                  </button>

                  <button
                    onClick={() =>
                      onEdit(user)
                    }
                    className="px-3 py-2 rounded-xl bg-yellow-100 text-yellow-700"
                  >

                    <Pencil size={16} />

                  </button>

                  <button
                    onClick={() =>
                      onDelete(user.id)
                    }
                    className="px-3 py-2 rounded-xl bg-red-100 text-red-700"
                  >

                    <Trash2 size={16} />

                  </button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}
