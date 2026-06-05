import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { MapPin, Hotel, UtensilsCrossed, Car, Binoculars } from 'lucide-react';

const PackageCard = ({ packageData, onBook }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/${packageData.destination}/package/${packageData.id}`);
  };

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0">
      {/* Package Image with Hot Offer Badge */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={packageData.image || packageData.images?.[0] || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4'}
          alt={packageData.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Hot Offer Badge */}
        <div className="absolute top-0 left-0 bg-green-600 text-white px-4 py-8 text-sm font-bold transform -rotate-45 -translate-x-8 -translate-y-4 w-32 text-center">
          Hot Offer
        </div>

        {/* On Request Badge */}
        <div className="absolute bottom-4 right-4 bg-green-600 text-white px-6 py-2 rounded-md font-semibold shadow-lg">
          On Request
        </div>
      </div>

      <CardContent className="p-6">
        {/* Package Title */}
        <h3 className="text-xl font-bold text-orange-500 mb-4 uppercase">
          {packageData.name}
        </h3>

        {/* Places Covered */}
        <div className="mb-4 pb-4 border-b">
          <div className="flex items-center space-x-2 text-orange-500 font-semibold mb-2">
            <MapPin className="w-5 h-5" />
            <span>Places Coverd</span>
          </div>
          <p className="text-slate-700 text-sm">
            {packageData.places_covered || packageData.destination}
          </p>
        </div>

        {/* Amenity Icons */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center border-2 border-slate-300 rounded">
              <Hotel className="w-6 h-6 text-slate-600" />
            </div>
            <p className="text-xs text-slate-600">Hotel</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center border-2 border-slate-300 rounded">
              <UtensilsCrossed className="w-6 h-6 text-slate-600" />
            </div>
            <p className="text-xs text-slate-600">Food</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center border-2 border-slate-300 rounded">
              <Car className="w-6 h-6 text-slate-600" />
            </div>
            <p className="text-xs text-slate-600">Car Rental</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center border-2 border-slate-300 rounded">
              <Binoculars className="w-6 h-6 text-slate-600" />
            </div>
            <p className="text-xs text-slate-600">Sightseeing</p>
          </div>
        </div>

        {/* Duration and View Details Button */}
        <div className="flex items-center justify-between">
          <div className="border-2 border-slate-300 px-6 py-3 text-center">
            <p className="text-slate-700 font-medium">{packageData.duration}</p>
          </div>
          <Button
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-6 text-base uppercase"
            onClick={handleViewDetails}
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PackageCard;
