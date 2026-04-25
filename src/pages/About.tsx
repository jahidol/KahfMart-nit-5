import { Target, Users, Award, ShieldCheck } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Happy Customers', value: '50K+' },
    { label: 'Products Sold', value: '120K+' },
    { label: 'Cities Covered', value: '64' },
    { label: 'Positive Reviews', value: '98%' },
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 bg-slate-50 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest mb-4 block">Our Story</span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight leading-tight uppercase">
              REDEFINING <span className="text-indigo-600">RETAIL</span> IN BANGLADESH
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Established in 2024, KAHF MART aims to bring premium products to the Bangladeshi market with a seamless online experience. We prioritize accessibility, speed, and trust.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="border-l-4 border-indigo-600 pl-4">
                <h4 className="font-bold text-slate-900 mb-2">Our Mission</h4>
                <p className="text-sm text-slate-500">Democratizing quality goods through direct-to-consumer digital channels.</p>
              </div>
              <div className="border-l-4 border-slate-300 pl-4">
                <h4 className="font-bold text-slate-900 mb-2">Technical Specs</h4>
                <p className="text-sm text-slate-500">Hosted on GitHub Pages with CNAME enabled. Fast loading, SEO optimized.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] bg-slate-200 rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=60"
                alt="Store Interior"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-slate-100 rounded-3xl -z-10 transform translate-x-4 translate-y-4"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white px-4 sm:px-6 lg:px-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-8 bg-gray-50 rounded-3xl border border-gray-100 transition-transform hover:-translate-y-2 duration-300">
                <div className="text-4xl font-black text-indigo-600 mb-2 italic uppercase">{stat.value}</div>
                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
           <h2 className="text-3xl font-black text-gray-900 mb-4 italic uppercase">WHAT WE STAND FOR</h2>
           <div className="w-24 h-1 bg-indigo-600 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4 group">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
              <Target className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Precision Quality</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Every item in our catalogue passes a rigorous 12-point quality inspection before shipping.</p>
          </div>

          <div className="space-y-4 group">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
              <Users className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">User Centric</h3>
            <p className="text-gray-500 text-sm leading-relaxed">We design our platform for people, not profiles. Intuitive navigation and local support.</p>
          </div>

          <div className="space-y-4 group">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
              <Award className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Trusted Service</h3>
            <p className="text-gray-500 text-sm leading-relaxed">With over 5 years of industry experience, trust is the foundation of every sale we make.</p>
          </div>

          <div className="space-y-4 group">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Secure Payments</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Your data security is our priority. Encrypted transactions and hassle-free returns policy.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
