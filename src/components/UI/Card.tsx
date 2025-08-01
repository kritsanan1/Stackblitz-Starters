
import React from 'react';
import { Star, MapPin, Clock, DollarSign } from 'lucide-react';
import { formatCurrency, truncateText } from '../../utils/helpers';

interface CardProps {
  title: string;
  description?: string;
  image?: string;
  location?: string;
  price?: number;
  rating?: number;
  time?: string;
  onClick?: () => void;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  image,
  location,
  price,
  rating,
  time,
  onClick,
  className = ''
}) => {
  return (
    <div 
      className={`card hover:shadow-lg transition-shadow duration-200 cursor-pointer ${className}`}
      onClick={onClick}
    >
      {image && (
        <div className="w-full h-48 bg-gray-200 rounded-lg mb-4 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE5MiIgdmlld0JveD0iMCAwIDMyMCAxOTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iMTkyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNDQgOTZMMTI4IDExMkwxMTIgOTZIMTQ0WiIgZmlsbD0iIzlDQTNBRiIvPgo8Y2lyY2xlIGN4PSIxNDAiIGN5PSI3NiIgcj0iMTIiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+';
            }}
          />
        </div>
      )}
      
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2 font-thai">
          {title}
        </h3>
        
        {description && (
          <p className="text-gray-600 text-sm mb-3 font-thai">
            {truncateText(description, 100)}
          </p>
        )}
        
        <div className="flex flex-wrap gap-2 text-sm text-gray-500">
          {location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span className="font-thai">{location}</span>
            </div>
          )}
          
          {price && (
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              <span className="font-thai">{formatCurrency(price)}</span>
            </div>
          )}
          
          {rating && (
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{rating.toFixed(1)}</span>
            </div>
          )}
          
          {time && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span className="font-thai">{time}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Card;
