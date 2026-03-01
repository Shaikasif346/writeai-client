import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const PLANS = [
  { id: 'free', name: 'Free', price: 0, credits: 10, popular: false, features: ['10 AI generations', 'All 6 AI tools', 'Basic support', 'Copy & download results'] },
  { id: 'pro', name: 'Pro', price: 299, credits: 500, popular: true, features: ['500 AI generations', 'All 6 AI tools', 'Priority support', 'History saved', 'Faster generation'] },
  { id: 'premium', name: 'Premium', price: 799, credits: 'Unlimited', popular: false, features: ['Unlimited generations', 'All 6 AI tools', '24/7 support', 'API access', 'Custom prompts', 'Early access to new tools'] },
];

export default function PricingPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const handleUpgrade = async (planId) => {
    if (!user) { navigate('/auth'); return; }
    if (planId === 'free') return;
    try {
      const res = await axios.post('/api/payment/upgrade', { plan: planId });
      updateUser({ plan: planId, credits: res.data.user.credits });
      alert(`🎉 Successfully upgraded to ${planId.toUpperCase()} plan!`);
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Upgrade failed');
    }
  };

  return (
    <div className="pricing-page">
      <Navbar />
      <div className="pricing-content">
        <div className="pricing-header">
          <h1>Simple, Transparent Pricing</h1>
          <p>Start free, upgrade when you need more</p>
        </div>
        <div className="plans-grid">
          {PLANS.map(plan => (
            <div key={plan.id} className={`plan-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">⭐ Most Popular</div>}
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                {plan.price === 0 ? 'Free' : `₹${plan.price}`}
                {plan.price > 0 && <span>/month</span>}
              </div>
              <div className="plan-credits">⚡ {plan.credits} credits</div>
              <ul className="plan-features">
                {plan.features.map(f => <li key={f}>✅ {f}</li>)}
              </ul>
              <button className={`plan-btn ${plan.id === 'free' ? 'free' : ''}`}
                onClick={() => handleUpgrade(plan.id)}
                disabled={user?.plan === plan.id}>
                {user?.plan === plan.id ? '✅ Current Plan' : plan.id === 'free' ? 'Get Started Free' : `Upgrade to ${plan.name}`}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
