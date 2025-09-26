import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password, rememberMe });
  };

  return (
    <div className="min-h-screen flex bg-pathfinder-cream">
      {/* Left side - Welcome section */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="flex items-center justify-center w-full h-full">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F3ef00927ee7d42ee9b777f7e70c8a367%2F4e63c765379348dfb5e507c475ce8d28"
            alt="PathFinders illustration"
            className="h-[763px] w-[320%] object-cover mr-auto"
          />
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="w-full lg:w-1/2 bg-white flex items-center justify-center pl-16 pr-8 py-8" style={{ backgroundImage: 'url(https://cdn.builder.io/api/v1/image/assets%2F3ef00927ee7d42ee9b777f7e70c8a367%2F284ea5fc015140e99323fdfc9797553c)', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundSize: 'cover' }}>
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center mb-8">
            <div className="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center mr-3">
              <svg width="20" height="20" viewBox="0 0 20 20" className="text-white">
                <path d="M10 2l2.5 7.5L20 10l-7.5 2.5L10 20l-2.5-7.5L0 10l7.5-2.5L10 2z" fill="currentColor"/>
              </svg>
            </div>
            <span className="text-2xl font-bold text-white">PathFinders</span>
          </div>

          {/* Login Card */}
          <div className="rounded-2xl p-8 shadow-2xl" style={{ background: 'linear-gradient(135deg, #913D26 0%, #C06E45 100%)' }}>
            {/* Tabs */}
            <div className="flex mb-8 rounded-lg p-1" style={{ backgroundColor: '#BB6941' }}>
              <button className="flex-1 py-2 px-4 text-white bg-pathfinder-brown rounded-md font-medium text-sm transition-all">
                Login
              </button>
              <Link
                to="/signup"
                className="flex-1 py-2 px-4 text-white/70 font-medium text-sm transition-all hover:text-white text-center"
              >
                Sign Up
              </Link>
            </div>

            {/* Welcome text */}
            <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-white/70 mb-8 text-sm">Login to your PathFinder account</p>

            {/* Login form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 text-white placeholder-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/20 text-sm font-extrabold underline"
                  style={{ backgroundColor: 'rgba(109, 42, 27, 0.89)', borderColor: 'rgb(206, 153, 136)' }}
                  required
                />
              </div>

              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 text-white placeholder-white/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/20 text-sm font-bold"
                  style={{ backgroundColor: 'rgba(109, 42, 27, 0.85)', borderColor: 'rgb(206, 153, 136)' }}
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-pathfinder-blue bg-pathfinder-brown border-pathfinder-brown rounded focus:ring-pathfinder-blue focus:ring-2"
                  />
                  <span className="ml-2 text-white/80 text-sm">Remember me</span>
                </label>
                <Link to="/forgot-password" className="text-white/70 text-sm hover:text-white transition-colors">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="w-full text-white py-3 rounded-xl font-medium hover:opacity-90 transition-colors text-sm shadow-lg"
                style={{ backgroundColor: '#001535' }}
              >
                Login
              </button>

              <p className="text-center text-white/70 text-sm">
                Don't have an account?{' '}
                <Link to="/signup" className="text-white hover:underline font-medium transition-colors">
                  Sign Up
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
