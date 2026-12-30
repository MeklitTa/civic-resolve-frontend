
import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

import {
  ClipboardList,
  Clock,
  CheckCircle,
  AlertTriangle,
  LogOut,
  RefreshCw,
  MapPin,
} from 'lucide-react';

import axios from 'axios';

import {
  getDepartments,
  getOfficerComplaints,
} from '../../services/officerService';

import type { Department } from '../../services/officerService';

import type {
  ComplaintStatus,
  OfficerComplaint,
} from '../../types/complaint';

function OfficerDashboard() {
  const { user, logout } = useAuth();

  const [complaints, setComplaints] = useState<OfficerComplaint[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [statusFilter, setStatusFilter] = useState('');
  const [departments, setDepartments] = useState<Department[]>([]);
  const [departmentFilter, setDepartmentFilter] = useState('');

  // Fetch complaints with status and department filters
  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getOfficerComplaints({
        page: 1,
        limit: 100,
        ...(statusFilter
          ? { status: statusFilter as ComplaintStatus }
          : {}),
        ...(departmentFilter
          ? { departmentId: departmentFilter }
          : {}),
      });

      setComplaints(response.data);
      setTotal(response.total);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          typeof err.response?.data?.message === 'string'
            ? err.response.data.message
            : 'Unable to load complaints. Please try again.',
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }, [statusFilter, departmentFilter]);

  // First useEffect: Fetch departments when dashboard opens
  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const data = await getDepartments();
        setDepartments(data);
      } catch (error) {
        console.error('Failed to load departments:', error);
      }
    };

    void fetchDepartments();
  }, []);

  // Second useEffect: Fetch complaints when dashboard opens
  // and whenever either filter changes
  useEffect(() => {
    void fetchComplaints();
  }, [fetchComplaints]);

  // Dashboard statistics
  const pendingCount = complaints.filter(
    (complaint) => complaint.status === 'PENDING',
  ).length;

  const resolvedCount = complaints.filter(
    (complaint) => complaint.status === 'RESOLVED',
  ).length;

  const highPriorityCount = complaints.filter(
    (complaint) =>
      complaint.priorityScore !== null &&
      complaint.priorityScore >= 70,
  ).length;

  const summaryCards = [
    {
      title: 'Total Complaints',
      value: total,
      icon: ClipboardList,
      color: 'text-blue-600',
      background: 'bg-blue-50',
    },
    {
      title: 'Pending Review',
      value: pendingCount,
      icon: Clock,
      color: 'text-yellow-600',
      background: 'bg-yellow-50',
    },
    {
      title: 'High Priority',
      value: highPriorityCount,
      icon: AlertTriangle,
      color: 'text-red-600',
      background: 'bg-red-50',
    },
    {
      title: 'Resolved',
      value: resolvedCount,
      icon: CheckCircle,
      color: 'text-green-600',
      background: 'bg-green-50',
    },
  ];

  // Status badge styles
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'ASSIGNED':
        return 'bg-blue-100 text-blue-800';
      case 'IN_PROGRESS':
        return 'bg-purple-100 text-purple-800';
      case 'RESOLVED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  // AI urgency badge styles
  const getUrgencyStyle = (urgency: string) => {
    switch (urgency) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-800';
      case 'HIGH':
        return 'bg-orange-100 text-orange-800';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800';
      case 'LOW':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-purple-700">
            CivicResolve
          </h1>
          <p className="text-sm text-slate-500">
            Complaint Officer Portal
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="font-semibold text-slate-800">
              {user?.fullName || user?.email}
            </p>
            <p className="text-xs text-slate-500">
              Complaint Officer
            </p>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 sm:p-8">

        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome back!
          </h2>
          <p className="text-slate-500 mt-2">
            Review citizen complaints, assess their urgency, and
            coordinate their assignment to departments.
          </p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {card.title}
                    </p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">
                      {card.value}
                    </h3>
                  </div>

                  <div className={`${card.background} p-3 rounded-lg`}>
                    <Icon size={24} className={card.color} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Complaints */}
        <div className="bg-white border border-slate-200 rounded-xl mt-8 shadow-sm">

          {/* Filters and refresh */}
          <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Recent Complaints
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Complaints submitted by citizens
              </p>
            </div>

            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">All Complaints</option>
              <option value="PENDING">Pending</option>
              <option value="ASSIGNED">Assigned</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
              <option value="REJECTED">Rejected</option>
            </select>

            {/* Department filter */}
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">All Departments</option>

              {departments.map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
            </select>

            {/* Refresh */}
            <button
              onClick={() => void fetchComplaints()}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-sm hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? 'animate-spin' : ''}
              />
              Refresh
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <div className="p-10 text-center text-slate-500">
              <RefreshCw className="animate-spin mx-auto mb-3" />
              Loading complaints...
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="p-6 text-center">
              <p className="text-red-600">{error}</p>
              <button
                onClick={() => void fetchComplaints()}
                className="mt-3 text-purple-700 font-semibold"
              >
                Try again
              </button>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && complaints.length === 0 && (
            <div className="p-10 text-center text-slate-500">
              No complaints found.
            </div>
          )}

          {/* Complaints table */}
          {!loading && !error && complaints.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="p-4">Complaint</th>
                    <th className="p-4">Citizen</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">AI Urgency</th>
                    <th className="p-4">Priority Score</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {complaints.map((complaint) => (
                    <tr
                      key={complaint.id}
                      className="hover:bg-slate-50"
                    >
                      <td className="p-4 min-w-52">
                        <p className="font-semibold text-slate-800">
                          {complaint.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          {complaint.complaintNumber}
                        </p>
                      </td>

                      <td className="p-4">
                        <p className="text-slate-700">
                          {complaint.citizen.fullName}
                        </p>
                        <p className="text-xs text-slate-500">
                          {complaint.citizen.email}
                        </p>
                      </td>

                      <td className="p-4">
                        <span className="flex items-center gap-1 text-slate-600">
                          <MapPin size={14} />
                          {complaint.location}
                        </span>
                      </td>

                      <td className="p-4">
                        {complaint.aiUrgency ? (
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-semibold ${getUrgencyStyle(complaint.aiUrgency)}`}
                          >
                            {complaint.aiUrgency}
                          </span>
                        ) : (
                          <span className="text-slate-400">
                            Not available
                          </span>
                        )}
                      </td>

                      <td className="p-4 font-semibold text-slate-700">
                        {complaint.priorityScore !== null
                          ? complaint.priorityScore.toFixed(2)
                          : 'Not assessed'}
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusStyle(complaint.status)}`}
                        >
                          {complaint.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

export default OfficerDashboard;
