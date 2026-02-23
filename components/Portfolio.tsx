
import React from 'react';
import { Download, ExternalLink, TrendingUp } from 'lucide-react';
import { PORTFOLIO } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <div className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Muskan IT Portfolio & Case Studies</h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
            <p className="mt-4 text-gray-600 text-lg max-w-2xl">
              Proven results from our recent digital marketing campaigns across various niches.
            </p>
          </div>
          <button className="flex items-center gap-2 px-6 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-lg">
            <Download size={20} />
            Download Portfolio PDF
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO.map((item) => (
            <div key={item.id} className="group relative bg-gray-50 p-8 rounded-[2rem] border-2 border-transparent hover:border-blue-100 hover:bg-white transition-all duration-300">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider mb-2">
                    {item.service}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-900">{item.client}</h3>
                </div>
                <div className="p-3 bg-white rounded-2xl shadow-sm text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <TrendingUp size={24} />
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8">
                <p className="text-sm text-gray-500 font-medium mb-1 uppercase tracking-tight">Campaign Highlights:</p>
                <p className="text-xl font-extrabold text-blue-600">{item.results}</p>
              </div>
              <button className="flex items-center gap-2 text-gray-900 font-bold hover:text-blue-600 transition-colors">
                View Case Study
                <ExternalLink size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
