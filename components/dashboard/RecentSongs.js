import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Music, ArrowRight, User, Clock } from "lucide-react";

const genreColors = {
  contemporary: "bg-blue-100 text-blue-800",
  traditional: "bg-purple-100 text-purple-800",
  gospel: "bg-amber-100 text-amber-800",
  hymn: "bg-green-100 text-green-800",
  praise: "bg-pink-100 text-pink-800",
  worship: "bg-indigo-100 text-indigo-800",
  christmas: "bg-red-100 text-red-800",
  easter: "bg-yellow-100 text-yellow-800"
};

const difficultyColors = {
  easy: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  hard: "bg-red-100 text-red-800"
};

export default function RecentSongs({ songs, isLoading }) {
  if (isLoading) {
    return (
      <Card className="shadow-lg border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="w-5 h-5 text-blue-600" />
            Recent Songs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="p-4 rounded-lg border border-slate-100">
                <Skeleton className="h-5 w-40 mb-2" />
                <Skeleton className="h-4 w-32 mb-3" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16 rounded-full" />
                  <Skeleton className="h-6 w-12 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-none">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Music className="w-5 h-5 text-blue-600" />
            Recent Songs
          </CardTitle>
          <Link to={createPageUrl("Songs")}>
            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {songs.length === 0 ? (
          <div className="text-center py-8">
            <Music className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 mb-4">No songs in your library yet</p>
            <Link to={createPageUrl("Songs")}>
              <Button className="bg-blue-900 hover:bg-blue-800">
                Add Your First Song
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {songs.map((song) => (
              <div key={song.id} className="p-4 rounded-lg bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow duration-200">
                <div className="mb-3">
                  <h3 className="font-semibold text-slate-900 mb-1 truncate">{song.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <User className="w-3 h-3" />
                    <span className="truncate">{song.artist || 'Unknown Artist'}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {song.genre && (
                      <Badge className={genreColors[song.genre] + " text-xs"}>
                        {song.genre}
                      </Badge>
                    )}
                    {song.key && (
                      <Badge variant="outline" className="text-xs">
                        Key: {song.key}
                      </Badge>
                    )}
                    {song.difficulty && (
                      <Badge className={difficultyColors[song.difficulty] + " text-xs"}>
                        {song.difficulty}
                      </Badge>
                    )}
                  </div>
                  {song.duration_minutes && (
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="w-3 h-3" />
                      {song.duration_minutes}m
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}