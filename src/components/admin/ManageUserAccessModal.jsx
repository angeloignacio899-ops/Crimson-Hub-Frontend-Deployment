import { useState } from "react";

const STATUS_OPTIONS = ["active", "inactive", "banned", "pending", "rejected"];

export default function ManageUserAccessModal({ user, onClose, onSave }) {
  const [roleId, setRoleId] = useState(user.role_id == null ? "" : String(user.role_id));
  const [status, setStatus] = useState((user.status || "inactive").toLowerCase());

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave({
      role_id: roleId === "" ? null : Number(roleId),
      status,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-gray-800">Manage account access</h2>
        <p className="text-sm text-gray-600">
          Update the role or status for {user.firstname} {user.lastname}. This change requires confirmation.
        </p>

        <label className="block text-sm font-medium text-gray-700">
          Role
          <select
            value={roleId}
            onChange={(event) => setRoleId(event.target.value)}
            className="mt-1 w-full rounded-lg border p-2"
          >
            <option value="">Unassigned</option>
            <option value="1">Student</option>
            <option value="2">Organizer</option>
            <option value="3">Admin</option>
          </select>
        </label>

        <label className="block text-sm font-medium text-gray-700">
          Account status
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="mt-1 w-full rounded-lg border p-2"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </option>
            ))}
          </select>
        </label>

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="rounded-lg bg-gray-200 px-4 py-2 text-gray-700">
            Cancel
          </button>
          <button type="submit" className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700">
            Review change
          </button>
        </div>
      </form>
    </div>
  );
}
