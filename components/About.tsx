
import React from 'react';

const About: React.FC = () => {
  const skills = ["Meta Ads", "Google Ads", "Shopify", "WordPress", "SEO", "Analytics", "Funnel"];

  return (
    <div className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
          <div className="relative mb-16 lg:mb-0">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl bg-white border-8 border-white group relative">
               <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200&h=1200" 
                alt="Muskan IT Corporate Office" 
                className="w-full h-full object-cover rounded-[2.5rem] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent"></div>
              
              {/* Branded Reception Signage Overlay */}
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 px-8 py-3 rounded-xl shadow-2xl flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-black text-white tracking-tighter drop-shadow-lg">
                  Muskan <span className="text-blue-400">IT</span>
                </span>
                <span className="text-[8px] uppercase tracking-[0.3em] font-bold text-blue-100 mt-1">Headquarters</span>
              </div>
            </div>
            
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl max-w-[220px] border border-gray-100 transform hover:-rotate-3 transition-transform duration-300">
              <p className="text-4xl font-black text-blue-600 mb-1">12+</p>
              <p className="text-gray-900 font-extrabold text-lg leading-tight">Years of Excellence</p>
              <p className="text-gray-500 text-xs font-semibold mt-1 uppercase tracking-widest">Digital Agency</p>
            </div>
          </div>
          <div>
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Who We Are
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
              Muskan IT: Bangladesh's Leading Digital Partner
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Muskan IT is a trusted E-commerce and Digital Marketing platform. We prioritize both high-end product quality and measurable marketing results.
            </p>
            <p className="text-gray-500 mb-10 text-lg leading-relaxed">
              Our mission is to empower entrepreneurs in Bangladesh by providing them with the necessary digital tools and marketing expertise to dominate their niche. We don't just sell services; we architect brands that thrive in the modern digital landscape.
            </p>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-2.5 bg-white border-2 border-blue-50 text-blue-600 rounded-2xl text-sm font-bold shadow-sm hover:border-blue-500 hover:text-blue-700 hover:shadow-md transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
