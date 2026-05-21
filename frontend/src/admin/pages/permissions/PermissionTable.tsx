import {
  Pencil,
  Trash2,
  ShieldCheck,
} from "lucide-react";

type Permission = {
  id: number;
  name: string;
};

type Props = {
  permissions: Permission[];
  onEdit: (permission: Permission) => void;
  onDelete: (id: number) => void;
};

export default function PermissionTable({
  permissions,
  onEdit,
  onDelete,
}: Props) {

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full min-w-[700px]">

          <thead className="bg-gray-50 border-b">

            <tr>

              <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">

                ID

              </th>

              <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">

                Permission Name

              </th>

              <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">

                Type

              </th>

              <th className="text-right px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">

                Actions

              </th>

            </tr>

          </thead>

          <tbody>

            {permissions.length > 0 ? (

              permissions.map((permission) => (

                <tr
                  key={permission.id}
                  className="border-b last:border-none hover:bg-gray-50 transition"
                >

                  {/* ID */}
                  <td className="px-6 py-4 text-sm font-medium text-gray-700">

                    #{permission.id}

                  </td>

                  {/* Name */}
                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <div className="h-10 w-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">

                        <ShieldCheck size={18} />

                      </div>

                      <div>

                        <p className="font-semibold text-gray-800">

                          {permission.name}

                        </p>

                        <p className="text-xs text-gray-400">

                          System Permission

                        </p>

                      </div>

                    </div>

                  </td>

                  {/* Type */}
                  <td className="px-6 py-4">

                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">

                      Active

                    </span>

                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">

                    <div className="flex items-center justify-end gap-2">

                      {/* Edit */}
                      <button
                        onClick={() =>
                          onEdit(permission)
                        }
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-yellow-100 text-yellow-700 hover:bg-yellow-200 transition text-sm font-medium"
                      >

                        <Pencil size={16} />

                        Edit

                      </button>

                      {/* Delete */}
                      <button
                        onClick={() =>
                          onDelete(
                            permission.id
                          )
                        }
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-red-100 text-red-700 hover:bg-red-200 transition text-sm font-medium"
                      >

                        <Trash2 size={16} />

                        Delete

                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={4}
                  className="text-center py-16"
                >

                  <div className="flex flex-col items-center justify-center">

                    <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">

                      <ShieldCheck
                        size={28}
                        className="text-gray-400"
                      />

                    </div>

                    <h3 className="text-lg font-semibold text-gray-700">

                      No Permissions Found

                    </h3>

                    <p className="text-sm text-gray-400 mt-1">

                      Start by creating a new permission.

                    </p>

                  </div>

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}