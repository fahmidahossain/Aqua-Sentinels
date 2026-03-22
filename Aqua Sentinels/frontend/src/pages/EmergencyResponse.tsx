import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { AlertTriangle, MapPin, Navigation, Ambulance, ShieldCheck, Zap, HeartHandshake, Award, TrendingUp, HandHeart, Trophy } from 'lucide-react';
import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const mockEvacuationRoute = [
  [40.712, -74.006],
  [40.714, -74.004],
  [40.716, -74.002],
  [40.720, -73.998],
];

const resourceAllocations = [
  { type: 'Pumps Deployed', count: 14, icon: <Zap className="w-5 h-5 text-yellow-500" />, color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
  { type: 'Barriers Placed', count: 450, icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { type: 'Emergency Vehicles', count: 8, icon: <Ambulance className="w-5 h-5 text-rose-500" />, color: 'bg-rose-50 text-rose-700 border-rose-200' },
];

export default function EmergencyResponse() {
  const [resourceDesc, setResourceDesc] = useState('');
  const [badgesEarned, setBadgesEarned] = useState<string[]>([]);

  const handleShareResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resourceDesc) return;
    
    // Simulate smart backend checking resource type
    const newBadge = 'Resource Hero 🏅';
    
    toast.success("Resource Shared Successfully!", {
      description: "Thank you for helping the community.",
      icon: <Award className="w-5 h-5 text-orange-500" />
    });
    
    if (!badgesEarned.includes(newBadge)) {
      setTimeout(() => {
        setBadgesEarned(prev => [newBadge, ...prev]);
        toast("New Badge Unlocked! 🎉", {
          description: `You earned the "${newBadge}" badge!`,
          className: "bg-gradient-to-r from-orange-400 to-amber-500 text-white font-bold border-none",
        });
      }, 1000);
    }
    
    setResourceDesc('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-600 via-rose-500 to-orange-500 text-white py-12 px-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/20 rounded-full blur-3xl pointer-events-none -mt-20 -mr-20"></div>
        <div className="absolute top-0 right-1/4 w-32 h-32 bg-yellow-400/30 rounded-full blur-2xl pointer-events-none"></div>
        <div className="container mx-auto max-w-7xl relative z-10 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 flex items-center gap-4">
              <AlertTriangle className="w-12 h-12 text-yellow-300" />
              Intelligent Response
            </h1>
            <p className="text-rose-100 text-lg max-w-2xl font-medium">
              Real-time evacuation routing, automated resource allocation, and community mutual aid. Every second counts.
            </p>
          </div>
          {badgesEarned.length > 0 && (
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shrink-0 transform hover:scale-105 transition-transform cursor-default">
              <p className="text-rose-100 text-xs font-bold uppercase tracking-wider mb-2 text-center">Your Badges</p>
              <div className="flex gap-2">
                {badgesEarned.map((badge, i) => (
                  <Badge key={i} variant="secondary" className="bg-gradient-to-r from-amber-300 to-yellow-500 text-yellow-900 border-none px-3 py-1 shadow-lg text-sm font-bold">
                    {badge}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto p-6 max-w-7xl flex-1 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Smart Routing Map */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-2xl border-0 overflow-hidden rounded-2xl ring-1 ring-slate-200">
              <CardHeader className="bg-white border-b border-slate-100 px-6 py-5 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-slate-800 text-2xl flex items-center gap-2">
                    <Navigation className="w-6 h-6 text-indigo-500" />
                    Dynamic Evacuation Route
                  </CardTitle>
                  <CardDescription className="text-base mt-1">AI-calculated safest path to Zone Alpha</CardDescription>
                </div>
                <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-1.5 text-sm uppercase tracking-wide">
                  Path Safe
                </Badge>
              </CardHeader>
              <div className="h-[450px] w-full relative">
                 <MapContainer center={[40.715, -74.004]} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                      attribution='&copy; OpenStreetMap'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Polyline positions={mockEvacuationRoute as [number, number][]} pathOptions={{ color: '#6366f1', weight: 8, opacity: 0.8 }} className="animate-pulse" />
                    <Marker position={mockEvacuationRoute[0] as [number, number]}>
                      <Popup>Your Location</Popup>
                    </Marker>
                    <Marker position={mockEvacuationRoute[mockEvacuationRoute.length - 1] as [number, number]}>
                      <Popup><b>Safe Shelter</b><br/>Capacity: 450/500</Popup>
                    </Marker>
                 </MapContainer>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {resourceAllocations.map((res, i) => (
                <div key={i} className={`p-5 rounded-2xl border shadow-sm flex items-center gap-4 transition-transform hover:-translate-y-1 ${res.color}`}>
                  <div className="bg-white p-3 rounded-full shadow-sm">
                    {res.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-2xl">{res.count}</h4>
                    <p className="text-sm font-semibold opacity-80">{res.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {/* Alerts Feed */}
            <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-xl">
              <CardHeader className="pb-3 border-b border-rose-100 bg-rose-50/50 rounded-t-xl">
                <CardTitle className="text-rose-800 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" /> Live Alerts feed
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="relative pl-6 border-l-2 border-rose-300">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-rose-500 ring-4 ring-rose-100 flex items-center justify-center animate-pulse"></span>
                  <p className="text-sm font-bold text-slate-800">Area Downtown will flood in 3 hours</p>
                  <p className="text-xs text-slate-500 mt-1">Pre-storm prediction based on 60mm/hr rainfall</p>
                </div>
                <div className="relative pl-6 border-l-2 border-orange-300">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-orange-500 ring-4 ring-orange-100"></span>
                  <p className="text-sm font-bold text-slate-800">Shelter B is nearing capacity (90%)</p>
                  <p className="text-xs text-slate-500 mt-1">Rerouting automated evacuation to Shelter C.</p>
                </div>
                <div className="relative pl-6 border-l-2 border-slate-200">
                  <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-300 ring-4 ring-white"></span>
                  <p className="text-sm font-bold text-slate-800">Pump Station 4 Activated</p>
                  <p className="text-xs text-slate-500 mt-1">Automated response initiated 10 mins ago.</p>
                </div>
              </CardContent>
            </Card>

            {/* Community Resource Sharing */}
            <Card className="shadow-2xl border-0 overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-90 transition-opacity group-hover:opacity-100"></div>
              <div className="relative z-10 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-2xl font-bold">
                    <HandHeart className="w-8 h-8 text-pink-300" />
                    Share Resources
                  </CardTitle>
                  <CardDescription className="text-indigo-100 text-base">
                    Have a water pump, sandbags, or an empty room? Share with those in emergency.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleShareResource} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="resource" className="text-indigo-100 font-semibold text-sm">What can you offer?</Label>
                      <Input 
                        id="resource" 
                        placeholder="e.g. 50 sandbags, portable pump..." 
                        value={resourceDesc}
                        onChange={e => setResourceDesc(e.target.value)}
                        className="bg-white/10 border-indigo-300/30 text-white placeholder:text-indigo-200/50 focus-visible:ring-indigo-300"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-white text-indigo-600 hover:bg-indigo-50 font-bold py-6 text-lg shadow-xl shadow-indigo-900/20 transition-all hover:-translate-y-1">
                      Offer Resource <HeartHandshake className="w-5 h-5 ml-2 text-pink-500" />
                    </Button>
                  </form>
                </CardContent>
                <CardFooter className="bg-black/10 mt-2 py-4 flex flex-col items-center border-t border-white/10">
                  <div className="flex items-center gap-2 text-sm font-medium text-indigo-100">
                    <Trophy className="w-4 h-4 text-yellow-300" />
                    Earn cool badges for helping your community!
                  </div>
                </CardFooter>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
