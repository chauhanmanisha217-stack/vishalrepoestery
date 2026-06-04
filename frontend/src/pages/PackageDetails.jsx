import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Clock, MapPin, CheckCircle, XCircle, Backpack, ArrowLeft, Phone } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const PackageDetails = () => {
  const { destination, packageId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
        const response = await fetch(`${BACKEND_URL}/api/package/${packageId}`);
        const data = await response.json();
        setPackageData(data);
      } catch (error) {
        console.error('Error fetching package:', error);
        toast({
          title: "Error",
          description: "Failed to load package details",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    if (packageId) {
      fetchPackage();
    }
  }, [packageId, toast]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center pt-24"><div className="text-2xl text-slate-600">Loading...</div></div>;
  }

  if (!packageData) {
    return <div className="min-h-screen flex items-center justify-center pt-24"><div className="text-center"><h2 className="text-3xl font-bold text-slate-900 mb-4">Package Not Found</h2><Button onClick={() => navigate(`/${destination}`)}>Go Back</Button></div></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="container mx-auto px-4">
        <Button variant="outline" className="mb-6" onClick={() => navigate(`/${destination}`)}><ArrowLeft className="w-4 h-4 mr-2" />Back to {destination}</Button>
        
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-4">{packageData.name}</h1>
              <p className="text-lg text-slate-600 mb-4">{packageData.description}</p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2 text-slate-600">
                  <Clock className="w-5 h-5 text-[#0F4C81]" />
                  <span>{packageData.duration}</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-600">
                  <MapPin className="w-5 h-5 text-[#0F4C81]" />
                  <span className="capitalize">{packageData.destination}</span>
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="text-4xl font-bold text-[#0F4C81] mb-2">{packageData.price}</div>
              <p className="text-sm text-slate-500 mb-4">per person</p>
              <div className="flex flex-col gap-2">
                <Button size="lg" className="bg-[#F4B400] hover:bg-[#F4B400]/90 text-slate-900 font-semibold" onClick={() => navigate('/contact')}>Book Now</Button>
                <Button size="lg" variant="outline" className="border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white" onClick={() => window.open('https://wa.me/919876543210', '_blank')}><Phone className="w-4 h-4 mr-2" />WhatsApp</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {packageData.highlights && packageData.highlights.length > 0 && (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Tour Highlights</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {packageData.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-5 h-5 text-[#F4B400] mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {packageData.itinerary && packageData.itinerary.length > 0 && (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Detailed Itinerary</h2>
                  <Accordion type="single" collapsible className="w-full">
                    {packageData.itinerary.map((day, index) => (
                      <AccordionItem key={index} value={`day-${day.day}`}>
                        <AccordionTrigger className="text-left hover:no-underline">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#4DA8DA] flex items-center justify-center text-white font-bold flex-shrink-0">{day.day}</div>
                            <div>
                              <div className="font-bold text-slate-900">Day {day.day}: {day.title}</div>
                              <div className="text-sm text-slate-600">{day.description}</div>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="ml-16 mt-4 space-y-3">
                            <h4 className="font-semibold text-slate-900">Activities:</h4>
                            <ul className="space-y-2">
                              {day.activities.map((activity, actIndex) => (
                                <li key={actIndex} className="flex items-start space-x-2">
                                  <CheckCircle className="w-4 h-4 text-[#F4B400] mt-1 flex-shrink-0" />
                                  <span className="text-slate-700">{activity}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            {packageData.inclusions && packageData.inclusions.length > 0 && (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center"><CheckCircle className="w-5 h-5 text-green-600 mr-2" />Inclusions</h3>
                  <ul className="space-y-2">
                    {packageData.inclusions.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" /><span>{item}</span></li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {packageData.exclusions && packageData.exclusions.length > 0 && (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center"><XCircle className="w-5 h-5 text-red-600 mr-2" />Exclusions</h3>
                  <ul className="space-y-2">
                    {packageData.exclusions.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-slate-700"><XCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" /><span>{item}</span></li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {packageData.things_to_carry && packageData.things_to_carry.length > 0 && (
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center"><Backpack className="w-5 h-5 text-[#0F4C81] mr-2" />Things to Carry</h3>
                  <ul className="space-y-2">
                    {packageData.things_to_carry.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-[#0F4C81] mt-0.5 flex-shrink-0" /><span>{item}</span></li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;
