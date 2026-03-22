import React, { useEffect, useState } from 'react';
import NavBar from '@/components/NavBar';
import WeatherMap from '@/components/WeatherMap';
import RoutePlanner from '@/components/RoutePlanner';
import SafetyAlert from '@/components/SafetyAlert';
import Footer from '@/components/Footer';
import { fetchWeatherData, WeatherData, WeatherAlert } from '@/utils/weatherApi';
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "@/components/ui/sonner";
import { CloudRain } from 'lucide-react';

export default function Index() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [currentAlert, setCurrentAlert] = useState<WeatherAlert | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadWeatherData = async () => {
      try {
        // Mock coordinates for NYC
        const data = await fetchWeatherData(40.7128, -74.006);
        setWeatherData(data);

        // Set the most severe alert as current
        if (data.alerts && data.alerts.length > 0) {
          const sortedAlerts = [...data.alerts].sort((a, b) => {
            const severityRank = { info: 0, warning: 1, danger: 2 };
            return severityRank[b.severity] - severityRank[a.severity];
          });
          setCurrentAlert(sortedAlerts[0]);
        }
      } catch (error) {
        console.error("Error fetching weather data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadWeatherData();
  }, []);

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      toast.success("Signed out successfully!");
    } catch (error: any) {
      toast.error(error.message || "Error signing out");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b border-sky-100 shadow-sm transition-all duration-300">
        <div className="container mx-auto py-4 px-4 flex justify-between items-center">
          <div className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <div className="bg-sky-100 p-2 rounded-xl text-sky-600 shadow-inner">
              <CloudRain className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-700 via-blue-500 to-sky-400 bg-clip-text text-transparent tracking-tight">Aqua Sentinels</h1>
          </div>
          <nav className="flex gap-4 items-center">
            <Link to="/forum" className="font-bold hover:text-primary transition-colors">
              Forum
            </Link>
            <Link to="/authority" className="font-bold hover:text-primary transition-colors">
              Dashboard
            </Link>
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground hidden md:inline-block">
                      {user.email}
                    </span>
                    <Button variant="outline" size="sm" onClick={handleSignOut}>
                      Sign Out
                    </Button>
                  </div>
                ) : (
                  <Button size="sm" onClick={() => navigate('/auth')}>
                    Sign In
                  </Button>
                )}
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {currentAlert && (
          <div className="container mx-auto py-6 px-4">
            <SafetyAlert
              level={currentAlert.severity}
              message={currentAlert.description}
            />
          </div>
        )}

        <section className="relative py-20 bg-background overflow-hidden selection:bg-sky-200">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-100/50 via-background to-background -z-10" />
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob -z-10"></div>
          <div className="absolute top-12 -right-12 w-80 h-80 bg-blue-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 -z-10"></div>

          <div className="container mx-auto text-center px-4 relative z-10">
            <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-blue-700 bg-clip-text text-transparent drop-shadow-sm">
                Aqua Sentinels
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-foreground font-medium mb-6 max-w-3xl mx-auto shadow-sky-100/50">
              From data to decisions: enabling predictive water intelligence & mapping
            </p>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Get real-time weather information and find the safest routes to avoid flooded areas during severe weather.
            </p>

            <div className="my-10 h-10"></div>
          </div>
        </section>

        <section className="py-20 bg-background relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-sky-50/50 to-transparent -z-10" />
          <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-bold mb-4 text-center">Core Platform Features</h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-center">
              Explore our innovative tools designed to keep you safe and informed during extreme weather events.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Feature 1 */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-sky-100 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300">
                <div>
                  <div className="w-14 h-14 bg-sky-100 rounded-2xl flex items-center justify-center text-sky-600 mb-6">
                    <CloudRain className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">Geospatial Risk Map</h3>
                  <p className="text-slate-600 mb-6">
                    Interactive multi-layer map showing real-time waterlogging heatmaps, infrastructure exposure, and live drainage network status.
                  </p>
                </div>
                <Button onClick={() => navigate('/risk-map')} className="w-full bg-sky-50 text-sky-700 hover:bg-sky-100 font-bold border border-sky-200">
                  Open Risk Map
                </Button>
              </div>

              {/* Feature 2 */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-purple-100 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300">
                <div>
                  <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">AI Prediction Engine</h3>
                  <p className="text-slate-600 mb-6">
                    Advanced machine learning models predicting water depth, detecting drain blockages, and forecasting risk zones in real-time.
                  </p>
                </div>
                <Button onClick={() => navigate('/predict')} className="w-full bg-purple-50 text-purple-700 hover:bg-purple-100 font-bold border border-purple-200">
                  View Predictions
                </Button>
              </div>

              {/* Feature 3 */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-rose-100 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300">
                <div>
                  <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600 mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">Intelligent Response</h3>
                  <p className="text-slate-600 mb-6">
                    Dynamic evacuation routing, automated emergency resource allocation, and a community resource sharing platform.
                  </p>
                </div>
                <Button onClick={() => navigate('/emergency')} className="w-full bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold border border-rose-200">
                  Emergency Hub
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-sky-50/50 to-transparent -z-10" />
          <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-bold mb-10 text-center">Share & Discover Location Conditions</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-center">
              Connect with others to share real-time information about weather conditions,
              road status, and safety alerts in different locations.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate('/forum')}
                className="px-8"
              >
                Browse Forum
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/forum/create')}
                className="px-8"
              >
                Share Condition
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-tr from-sky-100/40 via-blue-50/20 to-background">
          <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-bold mb-10 text-center">Features</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-sky-100 hover:shadow-[0_8px_30px_rgba(56,189,248,0.15)] hover:border-sky-300 transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="w-12 h-12 bg-sky-100 rounded-xl mb-6 flex items-center justify-center text-sky-600 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300">
                  <CloudRain size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">Location Conditions</h3>
                <p className="text-slate-600 leading-relaxed">
                  Get real-time updates about weather conditions, road status,
                  and safety alerts from community members.
                </p>
              </div>
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-sky-100 hover:shadow-[0_8px_30px_rgba(56,189,248,0.15)] hover:border-sky-300 transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="w-12 h-12 bg-blue-100 rounded-xl mb-6 flex items-center justify-center text-blue-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">Community Voting</h3>
                <p className="text-slate-600 leading-relaxed">
                  Vote on posts to highlight the most accurate and helpful information
                  about different locations.
                </p>
              </div>
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-sky-100 hover:shadow-[0_8px_30px_rgba(56,189,248,0.15)] hover:border-sky-300 transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl mb-6 flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">Visual Evidence</h3>
                <p className="text-slate-600 leading-relaxed">
                  Share and view images of current conditions to get a clear picture
                  of what to expect at your destination.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t border-border py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2025 Rain Route Refuge | Community-powered location conditions
          </p>
        </div>
      </footer>
    </div>
  );
}
