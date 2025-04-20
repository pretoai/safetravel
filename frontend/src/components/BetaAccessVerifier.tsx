import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useBeta } from '@/context/BetaContext';
import api from '@/lib/axios';

interface BetaVerifyResponse {
  valid: boolean;
  email?: string;
  error?: string;
}

const BetaAccessVerifier: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setBetaAccess, setBetaEmail } = useBeta();
  const [token, setToken] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await api.post<BetaVerifyResponse>('/core/waitlist/verify/', { token });
      if (data.valid) {
        setBetaAccess(true);
        if (data.email) {
          setBetaEmail(data.email);
        }
        
        // Redirect to the original destination or dashboard
        const from = location.state?.from?.pathname || '/dashboard';
        navigate(from);
      } else {
        setError(data.error || 'Invalid beta access token');
      }
    } catch (err) {
      setError('Failed to verify beta access. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Verify Beta Access</h2>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-gray-700 mb-2" htmlFor="token">
            Beta Access Token
          </label>
          <input
            type="text"
            id="token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your beta access token"
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
        >
          {loading ? 'Verifying...' : 'Verify Access'}
        </button>
      </form>
    </div>
  );
};

export default BetaAccessVerifier; 