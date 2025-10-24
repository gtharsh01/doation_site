import { useState, useEffect } from 'react';
import { X, Heart, User, Mail, MessageSquare, CreditCard } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { Database } from '../../lib/database.types';

type Campaign = Database['public']['Tables']['campaigns']['Row'];

interface DonationModalProps {
  campaign: Campaign | null;
  onClose: () => void;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

export function DonationModal({ campaign, onClose }: DonationModalProps) {
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const predefinedAmounts = ['500', '1000', '2500', '5000'];

  useEffect(() => {
    if (user) {
      setDonorEmail(user.email || '');
    }
  }, [user]);

  if (!campaign) return null;

  const handleAmountClick = (amt: string) => {
    setAmount(amt);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setAmount('');
  };

  const getFinalAmount = () => {
    return customAmount || amount;
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const finalAmount = getFinalAmount();
    if (!finalAmount || parseFloat(finalAmount) < 1) {
      setError('Please enter a valid donation amount');
      return;
    }

    if (!isAnonymous && !donorName.trim()) {
      setError('Please enter your name');
      return;
    }

    if (!donorEmail.trim()) {
      setError('Please enter your email');
      return;
    }

    setLoading(true);

    try {
      const res = await loadRazorpayScript();
      if (!res) {
        setError('Razorpay SDK failed to load. Please check your internet connection.');
        setLoading(false);
        return;
      }

      const { data: donation, error: donationError } = await supabase
        .from('donations')
        .insert({
          campaign_id: campaign.id,
          donor_id: user?.id || null,
          amount: parseFloat(finalAmount),
          donor_name: isAnonymous ? 'Anonymous' : donorName,
          donor_email: donorEmail,
          message: message || null,
          is_anonymous: isAnonymous,
          payment_status: 'pending',
        })
        .select()
        .single();

      if (donationError) throw donationError;

      const options = {
        key: 'rzp_test_RWLhTw6V5B7YE6',
        amount: parseFloat(finalAmount) * 100,
        currency: 'INR',
        name: 'GiveHope',
        description: `Donation for ${campaign.title}`,
        image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=200',
        handler: async function (response: any) {
          try {
            await supabase
              .from('donations')
              .update({
                payment_id: response.razorpay_payment_id,
                payment_status: 'completed',
              })
              .eq('id', donation.id);

            alert('Thank you for your generous donation!');
            onClose();
            window.location.reload();
          } catch (error) {
            console.error('Error updating donation:', error);
          }
        },
        prefill: {
          name: isAnonymous ? 'Anonymous' : donorName,
          email: donorEmail,
        },
        theme: {
          color: '#10b981',
        },
        modal: {
          ondismiss: async function () {
            await supabase
              .from('donations')
              .update({ payment_status: 'cancelled' })
              .eq('id', donation.id);
            setLoading(false);
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err: any) {
      setError(err.message || 'An error occurred while processing your donation');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="sticky top-0 bg-white p-6 border-b border-gray-200 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-gray-900">Make a Donation</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl">
            <h3 className="font-bold text-gray-900 mb-2">{campaign.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{campaign.description}</p>
          </div>

          <form onSubmit={handleDonate} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Amount (₹)
              </label>
              <div className="grid grid-cols-4 gap-3 mb-3">
                {predefinedAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handleAmountClick(amt)}
                    className={`py-3 rounded-lg font-semibold transition-all ${
                      amount === amt
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>
              <div className="relative">
                <input
                  type="number"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  placeholder="Enter custom amount"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  min="1"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="anonymous"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
              />
              <label htmlFor="anonymous" className="text-sm text-gray-700">
                Make this donation anonymous
              </label>
            </div>

            {!isAnonymous && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    placeholder="John Doe"
                    required={!isAnonymous}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message (Optional)
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 text-gray-400" size={20} />
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
                  placeholder="Share your thoughts or encouragement..."
                  rows={3}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-600 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center space-x-2"
            >
              <CreditCard size={20} />
              <span>{loading ? 'Processing...' : `Donate ₹${getFinalAmount() || '0'}`}</span>
            </button>

            <p className="text-xs text-center text-gray-500">
              Secure payment powered by Razorpay. Your payment information is encrypted and secure.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
