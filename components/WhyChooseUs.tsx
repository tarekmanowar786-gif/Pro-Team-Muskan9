
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const points = [
    "Data-driven strategy",
    "Creative ad design support",
    "Weekly performance reporting",
    "Fast response support",
    "Affordable packages",
  ];

  return (
    <div className="py-24 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">Why Choose Muskan IT?</h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              We combine technical expertise with a results-oriented mindset. Our goal is to ensure your investment translates into real business growth.
            </p>
            <div className="space-y-6">
              {points.map((point, idx) => (
                <div key={idx} className="flex items-center gap-4 text-white">
                  <div className="p-1 bg-white/20 rounded-full">
                    <CheckCircle2 size={24} />
                  </div>
                  <span className="text-xl font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-[3rem] border border-white/20 shadow-2xl">
              <div className="aspect-[4/3] rounded-2xl bg-gray-800 overflow-hidden relative">
                <img 
                  src="https://picsum.photos/seed/strategy/800/600" 
                  alt="Business meeting" 
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center text-white">
                    <p className="text-5xl font-black mb-2">100%</p>
                    <p className="text-xl font-bold">Client Satisfaction</p>
                    <div className="mt-6 px-6 py-2 bg-blue-600 rounded-full font-bold">Driven by Results</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
