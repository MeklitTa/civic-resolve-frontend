import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FilePlus2,
  ClipboardList,
  Bell,
  LogOut,
  LayoutDashboard,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';

function CitizenDashboard() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();


const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Desktop Sidebar */}
<aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col">

  <div className="p-6 border-b border-slate-100">
    <h1 className="text-2xl font-bold text-purple-700">
      CivicResolve
    </h1>
    <p className="text-xs text-slate-500 mt-1">
      Public Complaint Management
    </p>
  </div>

  <nav className="flex-1 p-4">
    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-purple-50 text-purple-700 font-medium">
      <LayoutDashboard size={20} />
      Overview
    </div>
  </nav>

  <div className="p-4 border-t border-slate-100">
    <button
      onClick={handleLogout}
      className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition"
    >
      <LogOut size={20} />
      Sign out
    </button>
  </div>

</aside>

{/* Mobile Sidebar Overlay */}
{mobileMenuOpen && (
  <div
    className="fixed inset-0 z-40 bg-black/40 md:hidden"
    onClick={() => setMobileMenuOpen(false)}
  />
)}

{/* Mobile Sidebar Drawer */}
<aside
  className={`fixed top-0 left-0 z-50 h-full w-72 bg-white shadow-xl transform transition-transform duration-300 md:hidden ${
    mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
  }`}
>
  <div className="p-6 border-b border-slate-100 flex justify-between items-center">
    <div>
      <h1 className="text-2xl font-bold text-purple-700">
        CivicResolve
      </h1>
      <p className="text-xs text-slate-500 mt-1">
        Public Complaint Management
      </p>
    </div>

    <button
      onClick={() => setMobileMenuOpen(false)}
      aria-label="Close navigation menu"
      className="p-2 rounded-lg hover:bg-slate-100"
    >
      <X size={22} />
    </button>
  </div>

  <nav className="flex-1 p-4">
    <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-purple-50 text-purple-700 font-medium">
      <LayoutDashboard size={20} />
      Overview
    </div>
  </nav>

  <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
    <button
      onClick={handleLogout}
      className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition"
    >
      <LogOut size={20} />
      Sign out
    </button>
  </div>
</aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">

<header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-5 flex justify-between items-center">

  <div className="flex items-center gap-3">

    {/* Mobile hamburger button */}
    <button
      onClick={() => setMobileMenuOpen(true)}
      aria-label="Open navigation menu"
      className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-700"
    >
      <Menu size={24} />
    </button>

    <div>
      <h2 className="text-xl font-semibold text-slate-800">
        Citizen Dashboard
      </h2>

      <p className="text-sm text-slate-500">
        Manage and track your public complaints.
      </p>
    </div>

  </div>

  <div className="flex items-center gap-3">
    <div className="hidden sm:block text-right">
      <p className="text-sm font-semibold text-slate-800">
        {user?.fullName || user?.email}
      </p>

      <p className="text-xs text-slate-500">
        Citizen
      </p>
    </div>

    <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
      {(user?.fullName || user?.email || 'C')
        .charAt(0).toUpperCase()}
    </div>
  </div>

</header>

        {/* Dashboard body */}
        <div className="p-6 lg:p-10 max-w-7xl mx-auto">

          {/* Welcome section */}
          <section className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">
              Welcome back!
            </h1>

            <p className="text-slate-500 mt-2">
              Your voice matters. Report public problems and help
              improve your community.
            </p>
          </section>

          {/* Information banner */}
          <section className="bg-purple-700 rounded-2xl p-7 text-white mb-8">

            <div className="flex items-start gap-4">
              <div className="bg-white/15 p-3 rounded-xl">
                <ShieldCheck size={28} />
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Your community, your voice.
                </h2>

                <p className="text-purple-100 mt-2 text-sm leading-6">
                  Submit public complaints, follow their progress,
                  and stay informed about actions taken by
                  responsible departments.
                </p>
              </div>
            </div>

          </section>

          {/* Quick actions */}
          <section>
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              What would you like to do?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

              {/* Submit complaint */}
              <div
                  onClick={() => navigate('/citizen/submit-complaint')}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md hover:border-purple-300 transition cursor-pointer"
                >
                <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center mb-5">
                  <FilePlus2 size={25} />
                </div>

                <h3 className="font-semibold text-lg text-slate-800">
                  Submit a Complaint
                </h3>

                <p className="text-sm text-slate-500 mt-2 leading-6">
                  Report problems such as damaged roads,
                  water interruptions, and sanitation issues.
                </p>

                 <div className="mt-5 text-sm text-purple-700 font-semibold">
                      Submit a complaint →
                 </div>
              </div>

              {/* My complaints */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition">
                <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-5">
                  <ClipboardList size={25} />
                </div>

                <h3 className="font-semibold text-lg text-slate-800">
                  My Complaints
                </h3>

                <p className="text-sm text-slate-500 mt-2 leading-6">
                  View your submitted complaints and
                  follow their resolution progress.
                </p>

                <div className="mt-5 text-sm text-blue-700 font-medium">
                  Coming next
                </div>
              </div>

              {/* Notifications */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition">
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-5">
                  <Bell size={25} />
                </div>

                <h3 className="font-semibold text-lg text-slate-800">
                  Notifications
                </h3>

                <p className="text-sm text-slate-500 mt-2 leading-6">
                  Receive updates when your complaint
                  changes status or is resolved.
                </p>

                <div className="mt-5 text-sm text-amber-700 font-medium">
                  Coming next
                </div>
              </div>

            </div>
          </section>

          {/* Footer */}
          <footer className="mt-12 pt-6 border-t border-slate-200 flex justify-between items-center text-xs text-slate-400">
            <span>CivicResolve © 2026</span>
            <span>Making public services more responsive.</span>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default CitizenDashboard;
