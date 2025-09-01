import React, { useState, useEffect } from "react";
import { Song } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Filter } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import SongForm from "../components/songs/SongForm";
import SongFilters from "../components/songs/SongFilters";
import SongList from "../components/songs/SongList";

export default function SongsPage() {
  const [songs, setSongs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSong, setEditingSong] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ genre: "all", difficulty: "all", key: "all" });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSongs();
  }, []);

  const loadSongs = async () => {
    setIsLoading(true);
    const fetchedSongs = await Song.list("-created_date");
    setSongs(fetchedSongs);
    setIsLoading(false);
  };

  const handleSubmit = async (songData) => {
    if (editingSong) {
      await Song.update(editingSong.id, songData);
    } else {
      await Song.create(songData);
    }
    setShowForm(false);
    setEditingSong(null);
    loadSongs();
  };

  const handleEdit = (song) => {
    setEditingSong(song);
    setShowForm(true);
  };

  const handleDelete = async (songId) => {
    await Song.delete(songId);
    loadSongs();
  };

  const filteredSongs = songs.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         song.artist?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         song.lyrics?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesGenre = filters.genre === "all" || song.genre === filters.genre;
    const matchesDifficulty = filters.difficulty === "all" || song.difficulty === filters.difficulty;
    const matchesKey = filters.key === "all" || song.key === filters.key;
    
    return matchesSearch && matchesGenre && matchesDifficulty && matchesKey;
  });

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Song Library</h1>
            <p className="text-slate-600 mt-1">Manage your worship songs and resources</p>
          </div>
          <Button 
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-900 hover:bg-blue-800 shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Song
          </Button>
        </div>

        <AnimatePresence>
          {showForm && (
            <SongForm
              song={editingSong}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false);
                setEditingSong(null);
              }}
            />
          )}
        </AnimatePresence>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-slate-100">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search songs by title, artist, or lyrics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-11"
                />
              </div>
            </div>
            <SongFilters filters={filters} onFilterChange={setFilters} />
          </div>
        </div>

        <SongList 
          songs={filteredSongs}
          isLoading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}