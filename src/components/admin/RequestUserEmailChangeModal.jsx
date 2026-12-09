import { useState } from "react";

export default function RequestUserEmailChangeModal({ user, isLoading, onClose, onSubmit }) {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(email.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow-xl">
        <h2 className="text-xl font-semibold text-gray-800">Request email change</h2>
        <p className="text-sm text-gray-600">
          The current email ({user.email}) will stay active until the user confirms ownership of the new address.
          A verification link will be sent to the new address, and the current address will be notified.
        </p>
        <label className="block text-sm font-medium text-gray-700">
          New email address
          <input
            type="email"
            required
            maxLength={320}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-lg border p-2"
            autoComplete="email"
          />
        </label>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} disabled={isLoading} className="rounded-lg bg-gray-200 px-4 py-2 text-gray-700 disabled:opacity-50">
            Cancel
          </button>
          <button type="submit" disabled={isLoading} className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50">
            {isLoading ? "Sending..." : "Send verification link"}
          </button>
        </div>
      </form>
    </div>
  );
}
