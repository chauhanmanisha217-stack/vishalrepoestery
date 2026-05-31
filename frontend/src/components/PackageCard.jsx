import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Clock, MapPin, Star } from 'lucide-react';

const PackageCard = ({ packageData, onBook }) => {
  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0">
      <CardHeader className="p-0 relative overflow-hidden">
        <div className="h-64 bg-gradient-to-br from-slate-200 to-slate-300 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center space-x-2 text-white">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">India</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0F4C81] transition-colors">
          {packageData.name}
        </h3>
        <div className="flex items-center space-x-2 text-slate-600 mb-4">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{packageData.duration}</span>
        </div>
        {packageData.highlights && (
          <ul className="space-y-2 mb-4">
            {packageData.highlights.slice(0, 3).map((highlight, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-slate-600">
                <Star className="w-4 h-4 text-[#F4B400] mt-0.5 flex-shrink-0" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-baseline space-x-2 mt-4">
          <span className="text-3xl font-bold text-[#0F4C81]">{packageData.price}</span>
          <span className="text-sm text-slate-500">per person</span>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button
          className="w-full bg-[#0F4C81] hover:bg-[#0F4C81]/90 text-white"
          onClick={() => onBook(packageData)}
        >
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PackageCard;