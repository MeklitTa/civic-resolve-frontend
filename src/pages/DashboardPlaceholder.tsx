import { useAuth } from '../context/AuthContext';

function DashboardPlaceholder() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-3xl font-bold text-purple-700">
          CivicResolve
        </h1>

        <h2 className="text-xl font-semibold mt-6">
          Welcome, Welcome, {user?.fullName || user?.email}!
        </h2>

        <p className="text-gray-600 mt-2">
          Your role: {user?.role}
        </p>

        <button
          onClick={logout}
          className="mt-6 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default DashboardPlaceholder;