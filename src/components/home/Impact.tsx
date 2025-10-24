import { Award, Heart, TrendingUp, Users } from 'lucide-react';

export function Impact() {
  return (
    <section id="impact" className="py-20 px-4 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Impact</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Together, we're creating lasting change in communities around the world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:scale-105 transition-transform animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full mb-4">
              <TrendingUp className="text-white" size={32} />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">₹2.5M+</div>
            <div className="text-gray-600">Total Raised</div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:scale-105 transition-transform animate-fade-in-up animation-delay-200">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full mb-4">
              <Users className="text-white" size={32} />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">15,000+</div>
            <div className="text-gray-600">Active Donors</div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:scale-105 transition-transform animate-fade-in-up animation-delay-400">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full mb-4">
              <Heart className="text-white" size={32} fill="white" />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">50+</div>
            <div className="text-gray-600">Active Campaigns</div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:scale-105 transition-transform animate-fade-in-up animation-delay-600">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full mb-4">
              <Award className="text-white" size={32} />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">100+</div>
            <div className="text-gray-600">Lives Transformed</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 animate-fade-in-up">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Success Stories
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/2588757/pexels-photo-2588757.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Success story"
                className="w-full h-48 object-cover rounded-xl"
              />
              <h4 className="text-xl font-bold text-gray-900">Clean Water Initiative</h4>
              <p className="text-gray-600">
                Provided clean drinking water to 5,000+ people in rural communities
              </p>
            </div>

            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/1720186/pexels-photo-1720186.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Success story"
                className="w-full h-48 object-cover rounded-xl"
              />
              <h4 className="text-xl font-bold text-gray-900">Education for All</h4>
              <p className="text-gray-600">
                Helped 1,000+ children access quality education and learning materials
              </p>
            </div>

            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/6647003/pexels-photo-6647003.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Success story"
                className="w-full h-48 object-cover rounded-xl"
              />
              <h4 className="text-xl font-bold text-gray-900">Medical Relief</h4>
              <p className="text-gray-600">
                Provided emergency medical support to 500+ families in need
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
