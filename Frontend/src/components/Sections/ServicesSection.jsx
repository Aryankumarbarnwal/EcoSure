import { useState } from 'react';
import { Sparkles, Filter, Search, Grid, List } from 'lucide-react';
import Card from "../Common/Card";
import servicesData from "./servicesData";
import FadeIn from "../Animations/FadeIn";

const ServicesSection = () => {
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const filters = [
    { id: 'all', label: 'All Services' },
    { id: 'organic', label: 'Organic' },
    { id: 'safety', label: 'Food Safety' },
    { id: 'sustainability', label: 'Sustainability' },
    { id: 'global', label: 'Global Access' }
  ];

  const filteredServices = servicesData.filter(service => {
    if (filter === 'all') return true;
    if (filter === 'organic') return service.title.includes('Organic');
    if (filter === 'safety') return service.title.includes('Food Safety');
    if (filter === 'sustainability') return service.title.includes('Sustainability');
    if (filter === 'global') return service.title.includes('Global');
    return true;
  }).filter(service => 
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.points.some(point => point.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <section className="py-24 bg-gradient-to-b from-white via-emerald-50/30 to-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header with Premium Effects */}
        <FadeIn>
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full blur-xl opacity-30"></div>
              <div className="relative bg-gradient-to-r from-emerald-500 to-cyan-500 p-4 rounded-2xl">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Premium Certification
              <span className="block bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
                Services Worldwide
              </span>
            </h2>

            <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
              End-to-end certification solutions backed by 15+ years of expertise, 
              ensuring seamless compliance with international standards.
            </p>
          </div>
        </FadeIn>

        {/* Filter & Search Bar */}
        <FadeIn delay={0.2}>
          <div className="mb-12 bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              
              {/* Search */}
              <div className="relative flex-1 max-w-2xl w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search certification services..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              {/* View Toggle */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center bg-gray-100 rounded-xl p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-md' : 'hover:bg-white/50'}`}
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-md' : 'hover:bg-white/50'}`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap gap-3 mt-6">
              <Filter className="w-5 h-5 text-gray-500 mt-1" />
              {filters.map((filterItem) => (
                <button
                  key={filterItem.id}
                  onClick={() => setFilter(filterItem.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === filterItem.id
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filterItem.label}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Services Grid */}
        <div className={`${viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : 'space-y-6'} gap-8`}>
          {filteredServices.map((service, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <Card {...service} />
            </FadeIn>
          ))}
        </div>

        {/* Empty State */}
        {filteredServices.length === 0 && (
          <FadeIn>
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-3">No Services Found</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                Try adjusting your search or filter to find what you're looking for.
              </p>
            </div>
          </FadeIn>
        )}

        {/* Stats Banner */}
        <FadeIn delay={0.4}>
          <div className="mt-20 relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-8 md:p-12">
            {/* Animated Background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.2),transparent_50%)]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(6,182,212,0.2),transparent_50%)]"></div>
            </div>
            
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-white mb-2">5000+</div>
                <div className="text-emerald-300 font-medium">Certified Clients</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">25+</div>
                <div className="text-emerald-300 font-medium">Countries</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">99%</div>
                <div className="text-emerald-300 font-medium">Success Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <div className="text-emerald-300 font-medium">Support</div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={0.5}>
          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">
              Need a custom certification solution?
            </p>
            <button className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl overflow-hidden transition-all hover:shadow-2xl hover:scale-105">
              <span className="relative z-10">Request Custom Proposal</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute inset-0 bg-white/10 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default ServicesSection;