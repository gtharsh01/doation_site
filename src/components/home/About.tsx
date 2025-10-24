import { Heart, Shield, Users, Globe } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose GiveHope</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to transparency, impact, and making every donation count
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center space-y-4 p-6 rounded-2xl hover:bg-gray-50 transition-colors animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full">
              <Heart className="text-emerald-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Direct Impact</h3>
            <p className="text-gray-600">
              100% of your donation goes directly to verified causes and beneficiaries
            </p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-2xl hover:bg-gray-50 transition-colors animate-fade-in-up animation-delay-200">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full">
              <Shield className="text-teal-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Secure Payments</h3>
            <p className="text-gray-600">
              Bank-level encryption and secure payment processing for peace of mind
            </p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-2xl hover:bg-gray-50 transition-colors animate-fade-in-up animation-delay-400">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 rounded-full">
              <Users className="text-cyan-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Community Driven</h3>
            <p className="text-gray-600">
              Join a compassionate community of donors making real change together
            </p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-2xl hover:bg-gray-50 transition-colors animate-fade-in-up animation-delay-600">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full">
              <Globe className="text-emerald-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Global Reach</h3>
            <p className="text-gray-600">
              Supporting verified campaigns and causes across multiple countries
            </p>
          </div>
        </div>

        <div className="mt-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="text-3xl font-bold text-gray-900">Our Mission</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              GiveHope was founded with a simple belief: that everyone deserves access to basic
              necessities and opportunities to thrive. We connect generous donors with verified
              causes that need support the most.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Every campaign on our platform is carefully vetted to ensure authenticity and
              maximum impact. We believe in complete transparency, which is why we provide
              regular updates on how donations are being used.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="px-6 py-3 bg-emerald-50 rounded-lg">
                <div className="text-2xl font-bold text-emerald-600">100+</div>
                <div className="text-sm text-gray-600">Lives Changed</div>
              </div>
              <div className="px-6 py-3 bg-teal-50 rounded-lg">
                <div className="text-2xl font-bold text-teal-600">98%</div>
                <div className="text-sm text-gray-600">Satisfaction Rate</div>
              </div>
              <div className="px-6 py-3 bg-cyan-50 rounded-lg">
                <div className="text-2xl font-bold text-cyan-600">24/7</div>
                <div className="text-sm text-gray-600">Support Available</div>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in-up animation-delay-200">
            <img
              src="https://images.pexels.com/photos/6646914/pexels-photo-6646914.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750"
              alt="Our mission"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
