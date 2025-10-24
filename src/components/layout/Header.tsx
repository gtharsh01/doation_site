import { useState } from "react";
import { Heart, Menu, X, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { AuthModal } from "../auth/AuthModal";
import { useNavigate } from "react-router-dom";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const openAuthModal = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  // ✅ Simple check for admin
  const isAdminUser = user?.email === "khushi@gmail.com";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md shadow-sm">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Brand */}
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-2 rounded-xl">
                <Heart className="text-white" size={28} fill="white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                GiveHope
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Home</a>
              <a href="#campaigns" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Campaigns</a>
              <a href="#about" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">About</a>
              <a href="#impact" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Impact</a>

              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-gray-700">
                    <User size={20} />
                    <span className="font-medium">{user.email}</span>

                    {/* Dashboard icon */}
                    {isAdminUser && (
                      <button
                        onClick={() => navigate("/dashboard")}
                        title="Dashboard"
                        className="hover:text-emerald-600 transition-colors"
                      >
                        <LayoutDashboard size={20} />
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => signOut()}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-red-600 transition-colors"
                  >
                    <LogOut size={20} />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <>
                  <button onClick={() => openAuthModal("login")} className="text-gray-700 hover:text-emerald-600 font-medium transition-colors">Sign In</button>
                  <button onClick={() => openAuthModal("signup")} className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-full hover:from-emerald-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg">Get Started</button>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-700">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4 animate-slide-down">
              <a href="#home" className="block text-gray-700 hover:text-emerald-600 font-medium">Home</a>
              <a href="#campaigns" className="block text-gray-700 hover:text-emerald-600 font-medium">Campaigns</a>
              <a href="#about" className="block text-gray-700 hover:text-emerald-600 font-medium">About</a>
              <a href="#impact" className="block text-gray-700 hover:text-emerald-600 font-medium">Impact</a>

              {user && (
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">{user.email}</p>

                  {isAdminUser && (
                    <button
                      onClick={() => { setIsMenuOpen(false); navigate("/dashboard"); }}
                      className="flex items-center space-x-1 mb-2 text-gray-600 hover:text-emerald-600"
                    >
                      <LayoutDashboard size={20} />
                      <span>Dashboard</span>
                    </button>
                  )}

                  <button onClick={() => signOut()} className="w-full px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                    Sign Out
                  </button>
                </div>
              )}

              {!user && (
                <>
                  <button onClick={() => openAuthModal("login")} className="block w-full text-left text-gray-700 hover:text-emerald-600 font-medium">Sign In</button>
                  <button onClick={() => openAuthModal("signup")} className="block w-full px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-full text-center">Get Started</button>
                </>
              )}
            </div>
          )}
        </nav>
      </header>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} defaultMode={authMode} />
    </>
  );
}
