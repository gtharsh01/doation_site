import { ArrowRight, TrendingUp, Users, Target } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="pt-24 pb-16 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-block px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-semibold">
              Making a Difference Together
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Transform Lives
              </span>
              <br />
              <span className="text-gray-900">One Donation at a Time</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Join thousands of compassionate donors making real impact in communities worldwide.
              Every contribution brings hope and creates lasting change.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#campaigns"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-full hover:from-emerald-600 hover:to-teal-600 transition-all transform hover:scale-105 shadow-lg"
              >
                <span>Start Donating</span>
                <ArrowRight size={20} />
              </a>
              <a
                href="#about"
                className="inline-flex items-center space-x-2 px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-full hover:border-emerald-500 hover:text-emerald-600 transition-all"
              >
                <span>Learn More</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-lg">
                  <TrendingUp className="text-emerald-600" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900">₹2.5M+</div>
                <div className="text-sm text-gray-600">Raised</div>
              </div>
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-teal-100 rounded-lg">
                  <Users className="text-teal-600" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900">15K+</div>
                <div className="text-sm text-gray-600">Donors</div>
              </div>
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-cyan-100 rounded-lg">
                  <Target className="text-cyan-600" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900">50+</div>
                <div className="text-sm text-gray-600">Campaigns</div>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in-up animation-delay-200">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-8 -right-4 w-24 h-24 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Helping hands"
                className="rounded-2xl shadow-2xl w-full h-64 object-cover transform hover:scale-105 transition-transform duration-300"
              />
              <img
                src="https://images.pexels.com/photos/6647120/pexels-photo-6647120.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Community support"
                className="rounded-2xl shadow-2xl w-full h-64 object-cover mt-8 transform hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
