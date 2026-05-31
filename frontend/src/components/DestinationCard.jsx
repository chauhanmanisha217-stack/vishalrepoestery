import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

const DestinationCard = ({ destination }) => {
  const navigate = useNavigate();

  return (
    <Card className="group overflow-hidden cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
      <div className="relative h-80 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <h3 className="text-2xl font-bold text-white mb-2">
            {destination.name}
          </h3>
          <p className="text-gray-200 text-sm mb-4">
            {destination.description}
          </p>
          <Button
            className="bg-[#F4B400] hover:bg-[#F4B400]/90 text-slate-900 font-semibold w-fit group/btn"
            onClick={() => navigate(`/${destination.slug}`)}
          >
            Explore
            <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default DestinationCard;