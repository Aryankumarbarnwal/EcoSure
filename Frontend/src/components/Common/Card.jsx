import { ArrowRight, CheckCircle, Star } from 'lucide-react';

const Card = ({ title, points, link, image, icon, color, stats }) => {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      
      {/* Premium Gradient Border Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-white rounded-2xl"></div>
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
      
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Icon Badge */}
        <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
          <span className="text-2xl">{icon}</span>
        </div>
        
        {/* Stats Badge */}
        {stats && (
          <div className="absolute bottom-4 left-4">
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-md">
              <p className="text-xs font-semibold text-gray-800">{stats}</p>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="relative p-6">
        {/* Title with Gradient */}
        <h3 className={`text-xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent mb-4`}>
          {title}
        </h3>

        {/* Points List with Icons */}
        <ul className="space-y-3 mb-6">
          {points.map((item, i) => (
            <li key={i} className="flex items-start">
              <CheckCircle className="w-5 h-5 text-emerald-500 mr-3 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>

        {/* Rating */}
        <div className="flex items-center mb-6">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" 
            />
          ))}
          <span className="text-sm text-gray-500 ml-2">(4.8/5)</span>
        </div>

        {/* CTA Button */}
        <div className="relative">
          <a
            href={link}
            className="group/btn inline-flex items-center justify-between w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white px-5 py-3 rounded-xl hover:shadow-lg transition-all duration-300"
          >
            <span className="font-semibold">Learn More</span>
            <ArrowRight className="w-5 h-5 transform group-hover/btn:translate-x-2 transition-transform" />
          </a>
          
          {/* Hover Effect Line */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-cyan-500 group-hover:w-full transition-all duration-300"></div>
        </div>
      </div>

      {/* Premium Corner Accents */}
      <div className="absolute top-0 left-0 w-16 h-16 overflow-hidden">
        <div className="absolute -top-8 -left-8 w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-transparent rotate-45"></div>
      </div>
      <div className="absolute bottom-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute -bottom-8 -right-8 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-transparent rotate-45"></div>
      </div>
    </div>
  );
};

export default Card;