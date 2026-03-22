import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import { BrainCircuit, CloudLightning, Waves, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { MapContainer, TileLayer, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Dummy Data
const rainfallData = [
  { time: '08:00', rainfall: 10, waterDepth: 5 },
  { time: '09:00', rainfall: 25, waterDepth: 18 },
  { time: '10:00', rainfall: 45, waterDepth: 35 },
  { time: '11:00', rainfall: 60, waterDepth: 55 },
  { time: '12:00', rainfall: 30, waterDepth: 62 },
  { time: '13:00', rainfall: 15, waterDepth: 48 },
];

const riskProportions = [
  { name: 'Low Risk', value: 45, color: '#10b981' }, // emerald-500
  { name: 'Medium Risk', value: 35, color: '#f59e0b' }, // amber-500
  { name: 'High Risk', value: 20, color: '#ef4444' }, // red-500
];

const heatmapGrid = [
  { lat: 40.712, lng: -74.004, intensity: 0.8, color: '#ef4444' },
  { lat: 40.716, lng: -74.008, intensity: 0.5, color: '#f59e0b' },
  { lat: 40.711, lng: -74.012, intensity: 0.2, color: '#10b981' },
  { lat: 40.720, lng: -74.001, intensity: 0.9, color: '#ef4444' },
];

export default function PredictionEngine() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-indigo-900 via-indigo-700 to-purple-800 text-white py-12 px-6 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute right-0 top-0 w-96 h-96 bg-purple-500/30 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-indigo-100 text-sm mb-4 font-medium backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                AI Engine Active & Learning
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 flex items-center gap-4">
                <BrainCircuit className="w-12 h-12 text-purple-300" />
                Prediction Engine
              </h1>
              <p className="text-indigo-200 text-lg max-w-2xl">
                Advanced machine learning models predicting waterlogging, rainfall impact, and drainage anomalies in real-time.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-center">
                <p className="text-indigo-200 text-sm font-semibold uppercase tracking-wider">Avg Accuracy</p>
                <p className="text-3xl font-bold text-white mt-1">94.2%</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-center">
                <p className="text-indigo-200 text-sm font-semibold uppercase tracking-wider">Models Running</p>
                <p className="text-3xl font-bold text-white mt-1">12</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6 max-w-7xl flex-1 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* KPI Cards */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl">
              <CardContent className="p-6 flex items-center gap-5">
                <div className="p-4 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl text-white shadow-blue-200 shadow-xl">
                  <Waves className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Max Predicted Depth</p>
                  <p className="text-3xl font-extrabold text-slate-800">62 <span className="text-xl text-slate-500 font-semibold">cm</span></p>
                  <p className="text-xs font-semibold text-rose-500 mt-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Area: Downtown
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl">
              <CardContent className="p-6 flex items-center gap-5">
                <div className="p-4 bg-gradient-to-br from-indigo-400 to-purple-600 rounded-2xl text-white shadow-purple-200 shadow-xl">
                  <CloudLightning className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Peak Rainfall in</p>
                  <p className="text-3xl font-extrabold text-slate-800">1<span className="text-xl text-slate-500 font-semibold">h</span> 45<span className="text-xl text-slate-500 font-semibold">m</span></p>
                  <p className="text-xs font-semibold text-indigo-500 mt-1">Intensity: 60mm/hr</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-xl">
              <CardContent className="p-6 flex items-center gap-5">
                <div className="p-4 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl text-white shadow-emerald-200 shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">Drain Blockages</p>
                  <p className="text-3xl font-extrabold text-slate-800">3 <span className="text-xl text-slate-500 font-semibold">Detected</span></p>
                  <p className="text-xs font-semibold text-emerald-600 mt-1">IoT sensors active</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-xl border-slate-100 rounded-2xl overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-slate-100 px-6 py-5">
                <CardTitle className="text-slate-800 flex items-center justify-between">
                  <span>Rainfall vs Water Accumulation</span>
                  <Badge variant="outline" className="text-purple-600 border-purple-200 bg-purple-50">Next 6 Hours</Badge>
                </CardTitle>
                <CardDescription>Predicted correlation between rain intensity and water depth</CardDescription>
              </CardHeader>
              <CardContent className="p-6 h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={rainfallData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRain" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      cursor={{ stroke: '#cbd5e1', strokeWidth: 2, strokeDasharray: '5 5' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                    <Area type="monotone" name="Rainfall (mm/h)" dataKey="rainfall" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorRain)" strokeWidth={3} />
                    <Area type="monotone" name="Water Depth (cm)" dataKey="waterDepth" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorWater)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="shadow-xl border-slate-100 rounded-2xl overflow-hidden h-full flex flex-col">
              <CardHeader className="bg-slate-50 border-b border-slate-100 px-6 py-5">
                <CardTitle className="text-slate-800">Area Risk Distribution</CardTitle>
                <CardDescription>Zone categorization by model</CardDescription>
              </CardHeader>
              <CardContent className="p-6 flex-1 flex flex-col items-center py-8">
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskProportions}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {riskProportions.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-full space-y-3 mt-4">
                  {riskProportions.map((risk, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 transition-transform hover:scale-105">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full shadow-inner" style={{ backgroundColor: risk.color }}></div>
                        <span className="font-semibold text-slate-700">{risk.name}</span>
                      </div>
                      <span className="font-bold text-slate-800 text-lg">{risk.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Heatmap Map View */}
          <div className="lg:col-span-3">
             <Card className="shadow-xl border-slate-100 rounded-2xl overflow-hidden">
               <CardHeader className="bg-slate-50 border-b border-slate-100 px-6 py-5">
                 <CardTitle className="text-slate-800 flex items-center gap-2">
                   Predicted Localized Heatmap
                   <Info className="w-4 h-4 text-slate-400" />
                 </CardTitle>
               </CardHeader>
               <div className="h-[400px] w-full relative group">
                 <div className="absolute inset-0 z-10 pointer-events-none ring-4 ring-inset ring-black/5 rounded-b-2xl"></div>
                 <MapContainer center={[40.714, -74.006]} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    />
                    {heatmapGrid.map((point, i) => (
                      <Circle
                        key={i}
                        center={[point.lat, point.lng]}
                        radius={300 * point.intensity + 100}
                        pathOptions={{
                          fillColor: point.color,
                          fillOpacity: point.intensity * 0.7,
                          color: point.color,
                          weight: 1
                        }}
                      />
                    ))}
                 </MapContainer>
               </div>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
