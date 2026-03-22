import React, { useState } from 'react';
import { MapContainer, TileLayer, Circle, Polyline, Tooltip, LayersControl, Polygon, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Map, Droplets, AlignVerticalSpaceAround, Factory, BellElectric } from 'lucide-react';

const mockCenter: [number, number] = [40.7128, -74.0060]; // NYC as dummy

// Dummy Data
const waterloggingHeatmap = [
  { center: [40.713, -74.005], radius: 300, risk: 'high', color: '#ff3366' },
  { center: [40.715, -74.008], radius: 200, risk: 'medium', color: '#ffcc00' },
  { center: [40.711, -74.002], radius: 400, risk: 'low', color: '#33cc33' },
];

const infrastructureExposure = [
  { path: [[40.711, -74.006], [40.714, -74.006], [40.714, -74.003]], name: 'Main City Road A', status: 'Floods in 2 hours', color: '#ff5555' },
  { path: [[40.715, -74.009], [40.717, -74.009]], name: 'Highway 5 Access', status: 'Floods in 45 mins', color: '#cc0000' },
];

const drainageNetwork = [
  { path: [[40.712, -74.007], [40.712, -74.004]], name: 'Central Drain A', state: 'flow-ok', color: '#00ccff' },
  { path: [[40.714, -74.005], [40.714, -74.001]], name: 'East Drain B', state: 'blocked', color: '#ff9900' },
];

export default function RiskMap() {
  const [layers, setLayers] = useState({
    heatmap: true,
    infrastructure: true,
    drainage: true,
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      <div className="bg-gradient-to-r from-blue-700 via-sky-600 to-blue-500 text-white py-12 px-6 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-10 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-300/20 rounded-full blur-3xl -ml-20 -mb-20"></div>
        <div className="container mx-auto max-w-7xl relative z-10 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2 flex items-center gap-3">
              <Map className="w-10 h-10 text-sky-200" />
              Smart Geospatial Risk Map
            </h1>
            <p className="text-sky-100 text-lg font-medium max-w-2xl">
              Real-time multi-layer GIS mapping. View waterlogging heatmaps, infrastructure exposure, and drainage network status all in one place.
            </p>
          </div>
          <div className="flex gap-2 bg-white/10 p-2 rounded-xl border border-white/20 backdrop-blur-sm">
            <Badge variant="secondary" className="bg-rose-500/20 text-rose-100 border-rose-400/50">High Risk Active</Badge>
            <Badge variant="secondary" className="bg-blue-500/20 text-blue-100 border-blue-400/50">Sensors Online</Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6 flex-1 flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/4 space-y-6">
          <Card className="shadow-lg border-sky-100 bg-white/60 backdrop-blur-lg">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-xl text-slate-800">
                <AlignVerticalSpaceAround className="w-5 h-5 text-sky-500" />
                Map Layers
              </CardTitle>
              <CardDescription>Toggle active GIS layers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-3 rounded-xl bg-sky-50/50 border border-sky-100 hover:bg-sky-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">
                    <Droplets className="w-4 h-4 text-rose-500" />
                  </div>
                  <Label htmlFor="heatmap" className="font-semibold text-slate-700 cursor-pointer">Live Heatmap</Label>
                </div>
                <Switch id="heatmap" checked={layers.heatmap} onCheckedChange={(c) => setLayers(prev => ({ ...prev, heatmap: c }))} className="data-[state=checked]:bg-rose-500" />
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-xl bg-purple-50/50 border border-purple-100 hover:bg-purple-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                    <Factory className="w-4 h-4 text-purple-600" />
                  </div>
                  <Label htmlFor="infrastructure" className="font-semibold text-slate-700 cursor-pointer">Infrastructure</Label>
                </div>
                <Switch id="infrastructure" checked={layers.infrastructure} onCheckedChange={(c) => setLayers(prev => ({ ...prev, infrastructure: c }))} className="data-[state=checked]:bg-purple-600" />
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-cyan-50/50 border border-cyan-100 hover:bg-cyan-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center">
                    <BellElectric className="w-4 h-4 text-cyan-600" />
                  </div>
                  <Label htmlFor="drainage" className="font-semibold text-slate-700 cursor-pointer">Drainage Network</Label>
                </div>
                <Switch id="drainage" checked={layers.drainage} onCheckedChange={(c) => setLayers(prev => ({ ...prev, drainage: c }))} className="data-[state=checked]:bg-cyan-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-rose-100 bg-gradient-to-br from-rose-50 to-orange-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-rose-800 text-lg">Alert Highlights</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex gap-2 items-start border-l-4 border-rose-500 pl-3">
                  <p className="text-sm font-medium text-slate-700">Highway 5 Access will flood in 45 mins. Avoid routing.</p>
                </li>
                <li className="flex gap-2 items-start border-l-4 border-orange-400 pl-3">
                  <p className="text-sm font-medium text-slate-700">East Drain B reported blocked. Water accumulation rising.</p>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="lg:w-3/4 h-[600px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
          <MapContainer center={mockCenter} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              className="map-tiles"
            />

            {layers.heatmap && waterloggingHeatmap.map((hm, i) => (
              <Circle
                key={`hm-${i}`}
                center={hm.center as [number, number]}
                radius={hm.radius}
                pathOptions={{
                  fillColor: hm.color,
                  fillOpacity: 0.4,
                  color: hm.color,
                  weight: 0
                }}
              >
                <Tooltip direction="top" className="custom-tooltip font-bold rounded-xl shadow-lg border-0 bg-white/90 backdrop-blur-md">
                  <span style={{ color: hm.color }}>Risk Level: {hm.risk.toUpperCase()}</span><br/>
                  Predicted Depth: {Math.floor(Math.random() * 50) + 10} cm
                </Tooltip>
              </Circle>
            ))}

            {layers.infrastructure && infrastructureExposure.map((inf, i) => (
              <Polyline
                key={`inf-${i}`}
                positions={inf.path as [number, number][]}
                pathOptions={{ color: inf.color, weight: 6, dashArray: '10, 10' }}
                className="animate-pulse"
              >
                <Tooltip sticky className="custom-tooltip font-bold">
                  {inf.name}<br/>
                  <span className="text-rose-600">{inf.status}</span>
                </Tooltip>
              </Polyline>
            ))}

            {layers.drainage && drainageNetwork.map((dn, i) => (
              <Polyline
                key={`dn-${i}`}
                positions={dn.path as [number, number][]}
                pathOptions={{ color: dn.color, weight: 4, opacity: 0.8 }}
              >
                <Tooltip sticky className="custom-tooltip">
                  {dn.name}<br/>
                  Status: {dn.state === 'blocked' ? 
                    <span className="text-orange-500 font-bold">BLOCKED ⚠️</span> : 
                    <span className="text-emerald-500 font-bold">FLOW OK ✅</span>
                  }
                </Tooltip>
              </Polyline>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
