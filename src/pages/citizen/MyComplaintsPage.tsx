import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  FilePlus2,
  MapPin,
  RefreshCw,
  AlertCircle,
  ClipboardList,
} from 'lucide-react';
import axios from 'axios';

import { getMyComplaints } from '../../services/complaintService';
import type { Complaint } from '../../types/complaint';

function MyComplaintsPage() {
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchComplaints = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getMyComplaints();
      setComplaints(data);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
          'Unable to load your complaints. Please try again.',
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchComplaints();
  }, []);

  const getStatusStyle = (status: Complaint['status']) => {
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
        return 'bg-slate-100 text-slate-800';
    }
  };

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
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">
      <div className="max-w-5xl mx-auto">

        <button
          onClick={() => navigate('/citizen')}
          className="flex items-center gap-2 text-slate-600 hover:text-purple-700 mb-6"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              My Complaints
            </h1>
            <p className="text-slate-500 mt-2">
              View and track the complaints you have submitted.
            </p>
          </div>

          <button
            onClick={() => navigate('/citizen/submit-complaint')}
            className="flex items-center justify-center gap-2 bg-purple-700 text-white px-5 py-3 rounded-lg hover:bg-purple-800 transition"
          >
            <FilePlus2 size={19} />
            Submit Complaint
          </button>
        </div>

        {loading && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <RefreshCw
              size={28}
              className="animate-spin text-purple-700 mx-auto mb-3"
            />
            <p className="text-slate-500">
              Loading your complaints...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-5">
            <div className="flex items-start gap-3 text-red-700">
              <AlertCircle size={22} className="shrink-0" />
              <p>{error}</p>
            </div>

            <button
              onClick={fetchComplaints}
              className="mt-4 bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && complaints.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <ClipboardList
              size={45}
              className="text-slate-400 mx-auto mb-4"
            />

            <h2 className="text-lg font-semibold text-slate-800">
              No complaints yet
            </h2>

            <p className="text-slate-500 mt-2">
              You haven't submitted any complaints.
            </p>

            <button
              onClick={() => navigate('/citizen/submit-complaint')}
              className="mt-5 bg-purple-700 text-white px-5 py-3 rounded-lg hover:bg-purple-800"
            >
              Submit Your First Complaint
            </button>
          </div>
        )}

        {!loading && !error && complaints.length > 0 && (
          <div className="space-y-5">
            <p className="text-sm text-slate-500">
              You have submitted {complaints.length}{' '}
              {complaints.length === 1 ? 'complaint' : 'complaints'}.
            </p>

            {complaints.map((complaint) => (
              <div
                key={complaint.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">

                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {complaint.title}
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                      Complaint No: {complaint.complaintNumber}
                    </p>
                  </div>

                  <span
                    className={`self-start px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(complaint.status)}`}
                  >
                    {complaint.status.replace('_', ' ')}
                  </span>
                </div>

                <p className="text-slate-600 text-sm mt-4 leading-relaxed">
                  {complaint.description}
                </p>

                <div className="flex flex-wrap gap-x-6 gap-y-3 mt-5 text-sm text-slate-500">

                  <span>
                    <strong className="text-slate-700">Category:</strong>{' '}
                    {complaint.category}
                  </span>

                  <span className="flex items-center gap-1">
                    <MapPin size={15} />
                    {complaint.location}
                  </span>

                  <span>
                    <strong className="text-slate-700">Submitted:</strong>{' '}
                    {new Date(complaint.createdAt).toLocaleDateString()}
                  </span>

                </div>

                <div className="border-t border-slate-100 mt-5 pt-4">
                  <p className="text-xs text-slate-500 mb-2">
                    AI urgency estimate
                  </p>

                  {complaint.aiUrgency ? (
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getUrgencyStyle(complaint.aiUrgency)}`}
                    >
                      {complaint.aiUrgency}
                    </span>
                  ) : (
                    <span className="text-sm text-slate-500">
                      Not available
                    </span>
                  )}

                  <p className="text-xs text-slate-400 mt-2">
                    This is an AI-generated estimate, not a final decision.
                    A complaint officer reviews the complaint.
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default MyComplaintsPage;