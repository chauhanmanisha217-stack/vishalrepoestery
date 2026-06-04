import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Clock, MapPin, Star, CheckCircle, XCircle, Backpack } from 'lucide-react';

const DetailedPackageCard = ({ packageData, onBook }) => {
  const navigate = useNavigate();

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0">
      <CardHeader className="p-0 relative overflow-hidden">
        <div className="h-64 bg-gradient-to-br from-slate-200 to-slate-300 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center space-x-2 text-white">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium capitalize">{packageData.destination}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        {/* Package Title */}
        <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-[#0F4C81] transition-colors">
          {packageData.name}
        </h3>
        
        {/* Places Covered and Duration in Grid */}
        <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b">
          <div>
            <div className="flex items-center space-x-2 text-[#F4B400] font-semibold mb-2">
              <MapPin className="w-5 h-5" />
              <span>Places Covered:</span>
            </div>
            <p className="text-slate-700 font-medium">{packageData.places_covered || packageData.destination}</p>
          </div>
          <div>
            <div className="flex items-center space-x-2 text-[#F4B400] font-semibold mb-2">
              <Clock className="w-5 h-5" />
              <span>Duration:</span>
            </div>
            <p className="text-slate-700 font-medium">{packageData.duration}</p>
          </div>
        </div>

        {/* Special Attentions */}
        {packageData.special_attentions && (
          <div className="mb-6 pb-6 border-b">
            <div className="flex items-center space-x-2 text-[#F4B400] font-semibold mb-3">
              <Star className="w-5 h-5" />
              <span>Special Attentions</span>
            </div>
            <p className="text-slate-600 leading-relaxed">{packageData.special_attentions}</p>
          </div>
        )}

        {/* Package Cost */}
        <div className="mb-6 pb-6 border-b">
          <div className="flex items-center space-x-2 text-[#F4B400] font-semibold mb-3">
            <span>Package Cost:</span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-sm text-slate-600">Starting From:</span>
            <span className="text-3xl font-bold text-[#0F4C81]">{packageData.price}</span>
            <span className="text-sm text-slate-500">per person</span>
          </div>
          <p className="text-sm text-slate-500 mt-2">(Customize this tour as per your requirements)</p>
        </div>

        {/* Tour Description */}
        {packageData.tour_description && (
          <div className="mb-6">
            <h4 className="text-xl font-bold text-[#F4B400] mb-3">Tour Description</h4>
            <p className="text-slate-600 leading-relaxed">{packageData.tour_description}</p>
          </div>
        )}

        {/* Highlights */}
        {packageData.highlights && packageData.highlights.length > 0 && (
          <div className="mb-4">
            <h4 className="font-semibold text-slate-900 mb-3">Tour Highlights</h4>
            <div className="space-y-2">
              {packageData.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Star className="w-4 h-4 text-[#F4B400] mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-slate-700">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detailed Information Accordion */}
        <Accordion type="single" collapsible className="w-full">
          {/* Itinerary */}
          {packageData.itinerary && packageData.itinerary.length > 0 && (
            <AccordionItem value="itinerary">
              <AccordionTrigger className="text-left font-semibold">
                📅 Day-wise Itinerary ({packageData.itinerary.length} Days)
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 mt-2">
                  {packageData.itinerary.map((day, index) => (
                    <div key={index} className="border-l-2 border-[#0F4C81] pl-4">
                      <div className="font-semibold text-slate-900 mb-1">
                        Day {day.day}: {day.title}
                      </div>
                      <p className="text-sm text-slate-600 mb-2">{day.description}</p>
                      {day.activities && day.activities.length > 0 && (
                        <ul className="space-y-1">
                          {day.activities.map((activity, actIndex) => (
                            <li key={actIndex} className="text-xs text-slate-600 flex items-start space-x-1">
                              <CheckCircle className="w-3 h-3 text-[#F4B400] mt-0.5 flex-shrink-0" />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Inclusions */}
          {packageData.inclusions && packageData.inclusions.length > 0 && (
            <AccordionItem value="inclusions">
              <AccordionTrigger className="text-left font-semibold">
                ✅ What's Included
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 mt-2">
                  {packageData.inclusions.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Exclusions */}
          {packageData.exclusions && packageData.exclusions.length > 0 && (
            <AccordionItem value="exclusions">
              <AccordionTrigger className="text-left font-semibold">
                ❌ What's Not Included
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 mt-2">
                  {packageData.exclusions.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-slate-700">
                      <XCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Things to Carry */}
          {packageData.things_to_carry && packageData.things_to_carry.length > 0 && (
            <AccordionItem value="things-to-carry">
              <AccordionTrigger className="text-left font-semibold">
                🎒 Things to Carry
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-2 mt-2">
                  {packageData.things_to_carry.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-slate-700">
                      <Backpack className="w-4 h-4 text-[#0F4C81] mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Button
          className="w-full bg-[#0F4C81] hover:bg-[#0F4C81]/90 text-white font-semibold"
          size="lg"
          onClick={() => onBook(packageData)}
        >
          Book This Package
        </Button>
      </CardFooter>
    </Card>
  );
};

export default DetailedPackageCard;
