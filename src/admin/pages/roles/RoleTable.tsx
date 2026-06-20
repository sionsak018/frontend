import {
  Pencil,
  Trash2,
  Shield,
} from "lucide-react";

export default function RoleTable({
  roles,
  onEdit,
  onDelete,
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
              Role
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

          {roles.map((role: any) => (

            <tr
              key={role.id}
              className="border-t"
            >

              <td className="p-4">
                #{role.id}
              </td>

              <td className="p-4">

                <div className="flex items-center gap-3">

                  <div className="h-10 w-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">

                    <Shield size={18} />

                  </div>

                  <div>

                    <p className="font-semibold">
                      {role.name}
                    </p>

                  </div>

                </div>

              </td>

              <td className="p-4">

                <div className="flex flex-wrap gap-2">

                  {role.permissions.map(
                    (perm: any) => (

                      <span
                        key={perm.id}
                        className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-xs"
                      >
                        {perm.name}
                      </span>

                    )
                  )}

                </div>

              </td>

              <td className="p-4">

                <div className="flex justify-end gap-2">

                  <button
                    onClick={() =>
                      onPermission(role)
                    }
                    className="px-3 py-2 rounded-xl bg-indigo-600 text-white"
                  >
                    Permissions
                  </button>

                  <button
                    onClick={() =>
                      onEdit(role)
                    }
                    className="px-3 py-2 rounded-xl bg-yellow-100 text-yellow-700"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() =>
                      onDelete(role.id)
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