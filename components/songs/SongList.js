import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Music, 
  User, 
  Clock, 
  MoreVertical, 
  Edit, 
  Trash2, 
  ExternalLink,
  FileText 
} from "lucide-react";

const genreColors = {
  contemporary: "bg-blue-100 text-blue-800 border-blue-200",
  traditional: "bg-purple-100 text-purple-800 border-purple-200",
  gospel: "bg-amber-100 text-amber-800 border-amber-200",
  hymn: "bg-green-100 text-green-800 border-green-200",
  praise: "bg-pink-100 text-pink-800 border-pink-200",
  worship: "bg-indigo-100 text-indigo-800 border-indigo-200",
  christmas: "bg-red-100 text-red-800 border-red-200",
  easter: "bg-yellow-100 text-yellow-800 border-yellow-200"
};

const difficultyColors = {
  easy: "bg-green-100 text-green-800 border-green-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  hard: "bg-red-100 text-red-800 border-red-200"
};

export default function SongList({ songs, isLoading, onEdit, onDelete }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array(6).fill(0).map((_, i) => (
          <Card key={i} className="shadow-lg">
            <CardContent className="p-6">
              <div className="space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16 rounded-full" />
                  <Skeleton className="h-6 w-12 rounded-full" />
                </div>
                <Skeleton className="h-16 w-full" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (songs.length === 0) {
    return (
      <div className="text-center py-16">
        <Music className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-slate-700 mb-2">No songs found</h3>
        <p className="text-slate-500">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      <AnimatePresence>
        {songs.map((song) => (
          <motion.div
            key={song.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-none bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-lg mb-1 truncate">
                      {song.title}
                    </h3>
                    {song.artist && (
                      <div className="flex items-center gap-1 text-slate-600 mb-3">
                        <User className="w-4 h-4" />
                        <span className="text-sm truncate">{song.artist}</span>
                      </div>
                    )}
                  </div>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(song)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      {song.audio_reference_url && (
                        <DropdownMenuItem asChild>
                          <a
                            href={song.audio_reference_url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Play Audio
                          </a>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem
                        onClick={() => onDelete(song.id)}
                        className="text-red-600 focus:text-red-600"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {song.genre && (
                    <Badge className={genreColors[song.genre] + " border"}>
                      {song.genre.charAt(0).toUpperCase() + song.genre.slice(1)}
                    </Badge>
                  )}
                  {song.key && (
                    <Badge variant="outline" className="border-slate-300">
                      Key: {song.key}
                    </Badge>
                  )}
                  {song.difficulty && (
                    <Badge className={difficultyColors[song.difficulty] + " border"}>
                      {song.difficulty}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                  {song.tempo && (
                    <span>{song.tempo} BPM</span>
                  )}
                  {song.duration_minutes && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{song.duration_minutes}m</span>
                    </div>
                  )}
                </div>

                {(song.lyrics || song.chord_chart) && (
                  <div className="border-t pt-4 space-y-2">
                    {song.lyrics && (
                      <div className="flex items-start gap-2">
                        <FileText className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-600 line-clamp-3">
                          {song.lyrics.substring(0, 120)}...
                        </p>
                      </div>
                    )}
                    {song.chord_chart && (
                      <div className="flex items-start gap-2">
                        <Music className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-600 line-clamp-2">
                          {song.chord_chart.substring(0, 80)}...
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {song.tags && song.tags.length > 0 && (
                  <div className="border-t pt-3 mt-3">
                    <div className="flex flex-wrap gap-1">
                      {song.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {song.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{song.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}