
import React from 'react';
import { Star, Quote, UserCircle2, BadgeCheck } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Sabbir Ahmed",
      role: "E-commerce Entrepreneur",
      text: "Muskan IT has completely changed how we run our Facebook ads. Our sales increased by 60% within just two months! Highly recommended for any BD business.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
      avatarColor: "bg-blue-100 text-blue-600",
      delay: "0s"
    },
    {
      name: "Rimi Chowdhury",
      role: "Founder, Fashion Hub",
      text: "The products I bought from their shop were top-notch, and their marketing strategy for my brand was exactly what I needed to scale my page.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
      avatarColor: "bg-pink-100 text-pink-600",
      delay: "0.5s"
    },
    {
      name: "Hasnat Jamil",
      role: "Local Business Owner",
      text: "Highly professional team. Their weekly reporting keeps me informed and confident about where my budget is going. Best digital agency in Dhaka.",
      stars: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
      avatarColor: "bg-indigo-100 text-indigo-600",
      delay: "1s"
    },
  ];

  return (
    <div className="bg-white py-24 px-4 sm:px-6 lg:px-8">
      <style>
        {`
          @keyframes floatAvatar {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0px); }
          }
          .animate-float-avatar {
            animation: floatAvatar 4s ease-in-out infinite;
          }
          @keyframes verifiedPulse {
            0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
            70% { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
            100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
          }
          .verified-pulse-ring {
            animation: verifiedPulse 2s infinite;
          }
        `}
      </style>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 tracking-tight">What Our <span className="text-blue-600">Clients</span> Say</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="p-8 sm:p-10 rounded-[2.5rem] bg-gray-50 relative border border-gray-100 flex flex-col justify-between hover:shadow-xl hover:bg-white hover:-translate-y-2 transition-all duration-500 group">
              <Quote className="absolute top-8 right-10 text-blue-100 group-hover:text-blue-200 transition-colors" size={60} />
              
              <div className="relative z-10">
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(review.stars)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-700 text-lg font-medium italic mb-8 leading-relaxed">
                  "{review.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 relative z-10">
                <div className="relative">
                  <div 
                    className={`w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center shadow-lg border-2 border-white animate-float-avatar ${review.avatarColor}`}
                    style={{ animationDelay: review.delay }}
                  >
                    {review.avatar ? (
                      <img 
                        src={review.avatar} 
                        alt={review.name} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <UserCircle2 size={32} />
                    )}
                  </div>
                  {/* GREEN VERIFIED STYLE */}
                  <div className="absolute -bottom-1.5 -right-1.5 bg-white rounded-full p-1 shadow-lg z-20 border border-emerald-50 verified-pulse-ring">
                    <div className="bg-emerald-500 rounded-full p-0.5 flex items-center justify-center">
                      <BadgeCheck size={14} className="text-white fill-emerald-500" />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="font-black text-gray-900 text-lg leading-tight">{review.name}</p>
                  <p className="text-blue-600 text-xs font-bold uppercase tracking-wider mt-1">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-gray-400 font-bold text-sm uppercase tracking-[0.3em]">Trusted by 1,200+ Businesses Nationwide</p>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
