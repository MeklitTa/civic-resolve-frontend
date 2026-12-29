
import {useState,type FormEvent,type ChangeEvent,} from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  FilePlus2,
  MapPin,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import axios from 'axios';

import { createComplaint } from '../../services/complaintService';
import type {
  Complaint,
  CreateComplaintDto,
} from '../../types/complaint';

function SubmitComplaintPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<CreateComplaintDto>({
    title: '',
    description: '',
    category: '',
    location: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submittedComplaint, setSubmittedComplaint] =
    useState<Complaint | null>(null);

  const handleChange = (
  event: ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError('');
    setLoading(true);

    try {
      const complaint = await createComplaint(formData);

      setSubmittedComplaint(complaint);
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const message = err.response?.data?.message;

        setError(
          Array.isArray(message)
            ? message.join(', ')
            : message || 'Unable to submit your complaint. Please try again.',
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (submittedComplaint) {
    return (
      <div className="min-h-screen bg-slate-50 p-5 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-lg w-full text-center">

          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={36} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Complaint Submitted!
          </h1>

          <p className="text-slate-500 mt-3">
            Your complaint has been successfully submitted.
            You can use the complaint number below to track it.
          </p>

          <div className="bg-purple-50 rounded-xl p-5 mt-6">
            <p className="text-sm text-purple-700">
              Your complaint number
            </p>

            <p className="text-2xl font-bold text-purple-800 mt-2">
              {submittedComplaint.complaintNumber}
            </p>
          </div>

          <div className="mt-5 text-left bg-slate-50 rounded-xl p-4">
            <p className="text-sm text-slate-500">
              Initial status
            </p>
            <p className="font-semibold text-slate-800 mt-1">
              {submittedComplaint.status}
            </p>

            <p className="text-sm text-slate-500 mt-4">
              AI urgency estimate
            </p>

            <p className="font-semibold text-slate-800 mt-1">
              {submittedComplaint.aiUrgency || 'Not available'}
            </p>

            <p className="text-xs text-slate-500 mt-2">
              This is an initial AI estimate. A complaint officer
              will review the complaint.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-7">
            <button
              onClick={() => navigate('/citizen/my-complaints')}
              className="flex-1 bg-purple-700 text-white py-3 rounded-lg hover:bg-purple-800 transition"
            >
              View My Complaints
            </button>

            <button
              onClick={() => navigate('/citizen')}
              className="flex-1 border border-slate-300 text-slate-700 py-3 rounded-lg hover:bg-slate-50 transition"
            >
              Dashboard
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-8">

      <div className="max-w-3xl mx-auto">

        <button
          onClick={() => navigate('/citizen')}
          className="flex items-center gap-2 text-slate-600 hover:text-purple-700 mb-6"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">

          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center">
              <FilePlus2 size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Submit a Complaint
              </h1>
              <p className="text-sm text-slate-500">
                Report a public problem in your community.
              </p>
            </div>
          </div>

          <div className="bg-purple-50 text-purple-800 rounded-lg p-4 mt-6 mb-7 text-sm">
            Please provide accurate information so the
            responsible department can understand the problem.
          </div>

          {error && (
            <div className="flex items-start gap-2 bg-red-50 text-red-700 p-4 rounded-lg mb-6">
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Complaint Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                maxLength={200}
                required
                placeholder="Example: Damaged road near the school"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              />

              <p className="text-xs text-slate-400 mt-1">
                Maximum 200 characters.
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category
              </label>

              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                maxLength={100}
                required
                placeholder="Example: Road Infrastructure"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              />

              <p className="text-xs text-slate-400 mt-1">
                Describe the type of public problem.
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Location
              </label>

              <div className="relative">
                <MapPin
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder="Enter the problem's location"
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Complaint Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                minLength={10}
                required
                rows={6}
                placeholder="Explain what happened, where it happened, and how it affects the community..."
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500 resize-y"
              />

              <p className="text-xs text-slate-400 mt-1">
                Please provide at least 10 characters.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-700 text-white font-semibold py-3 rounded-lg hover:bg-purple-800 disabled:opacity-60 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Submitting...' : 'Submit Complaint'}
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default SubmitComplaintPage;
