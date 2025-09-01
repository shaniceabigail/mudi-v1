import React, { useState, useEffect } from "react";
import { Song, Service, TeamMember } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Music, 
  Calendar, 
  Users, 
  Plus,
  Clock,
  Star,
  TrendingUp,
  Heart
} from "lucide-react";
import { format, isAfter, isBefore, addDays } from "date-fns";

import QuickStats from "../components/dashboard/QuickStats";
import UpcomingServices from "../components/dashboard/UpcomingServices";
import RecentSongs from "../components/dashboard/RecentSongs";
import TeamActivity from "../components/dashboard/TeamActivity";

export default function Dashboard() {
  const [songs, setSongs] = useState([]);
  const [services, setServices] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const [songsData, servicesData, teamData] = await Promise.all([
        Song.list("-created_date", 10),
        Service.list("-date", 5),
        TeamMember.list("-created_date", 8)
      ]);
      setSongs(songsData);
      setServices(servicesData);
      setTeamMembers(teamData);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setIsLoading(false);
  };

  const upcomingServices = services.filter(service => 
    isAfter(new Date(service.date), new Date())
  ).slice(0, 3);

  const recentSongs = songs.slice(0, 6);

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-slate-600 text-lg">
              {format(new Date(), "EEEE, MMMM d, yyyy")}
            </p>
          </div>
          
          <div className="flex gap-3">
            <Link to={createPageUrl("Songs")}>
              <Button className="bg-blue-900 hover:bg-blue-800 text-white shadow-lg">
                <Music className="w-4 h-4 mr-2" />
                Add Song
              </Button>
            </Link>
            <Link to={createPageUrl("Services")}>
              <Button variant="outline" className="border-blue-200 hover:bg-blue-50">
                <Calendar className="w-4 h-4 mr-2" />
                Plan Service
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <QuickStats 
            title="Total Songs" 
            value={songs.length}
            icon={Music}
            bgColor="bg-blue-500"
            textColor="text-blue-600"
            bgLight="bg-blue-50"
          />
          <QuickStats 
            title="Upcoming Services" 
            value={upcomingServices.length}
            icon={Calendar}
            bgColor="bg-amber-500"
            textColor="text-amber-600"
            bgLight="bg-amber-50"
          />
          <QuickStats 
            title="Team Members" 
            value={teamMembers.length}
            icon={Users}
            bgColor="bg-green-500"
            textColor="text-green-600"
            bgLight="bg-green-50"
          />
          <QuickStats 
            title="This Month" 
            value={services.filter(s => {
              const serviceDate = new Date(s.date);
              const now = new Date();
              return serviceDate.getMonth() === now.getMonth() && 
                     serviceDate.getFullYear() === now.getFullYear();
            }).length}
            icon={TrendingUp}
            bgColor="bg-purple-500"
            textColor="text-purple-600"
            bgLight="bg-purple-50"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            <UpcomingServices 
              services={upcomingServices}
              isLoading={isLoading}
            />
            
            <RecentSongs 
              songs={recentSongs}
              isLoading={isLoading}
            />
          </div>

          {/* Right Column - 1/3 width */}
          <div className="space-y-6">
            <TeamActivity 
              teamMembers={teamMembers}
              isLoading={isLoading}
            />

            {/* Inspiration Card */}
            <Card className="bg-gradient-to-br from-blue-900 to-blue-800 text-white border-none shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Heart className="w-6 h-6 text-amber-200 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Daily Inspiration</h3>
                    <p className="text-blue-100 text-sm leading-relaxed">
                      "Sing to the Lord a new song; sing to the Lord, all the earth. 
                      Sing to the Lord, praise his name; proclaim his salvation day after day."
                    </p>
                    <p className="text-amber-200 text-xs mt-2 font-medium">— Psalm 96:1-2</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}