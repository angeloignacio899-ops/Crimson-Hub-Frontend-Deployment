import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { confirmEmailChange } from "../api/userApi";

export default function ConfirmEmailChangePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");
  const [message, setMessage] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    if (!token) {
      setMessage("This email confirmation link is invalid or expired.");
      return;
    }

    setIsLoading(true);
    setMessage("");
    try {
      const result = await confirmEmailChange(token);
      setMessage(result.message);
      setIsConfirmed(true);
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not confirm this email change.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <section className="w-full max-w-lg rounded-xl bg-white p-8 text-center shadow-lg">
        <h1 className="mb-3 text-2xl font-bold text-gray-800">Confirm email change</h1>
        <p className="mb-6 text-gray-600">
          Confirm that you own the new email address. Your account email changes only after confirmation.
        </p>
        {message && (
          <p role="status" className={`mb-4 text-sm ${isConfirmed ? "text-green-700" : "text-red-600"}`}>
            {message}
          </p>
        )}
        {!isConfirmed ? (
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isLoading || !token}
            className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isLoading ? "Confirming..." : "Confirm email"}
          </button>
        ) : (
          <button type="button" onClick={() => navigate("/login")} className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700">
            Continue to sign in
          </button>
        )}
      </section>
    </main>
  );
}
