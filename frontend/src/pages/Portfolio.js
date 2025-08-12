import React, { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { 
  Play, 
  Pause, 
  Search, 
  Music, 
  Clock,
  Filter,
  Download,
  Heart,
  Share2
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { mockData } from "../data/mock";
import AudioPlayer from "../components/AudioPlayer";

const Portfolio = () => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [likedTracks, setLikedTracks] = useState([]);

  const genres = ["all", "Bollywood", "EDM/Punjabi", "Romantic", "Traditional", "Hip-Hop", "Retro"];

  const filteredMixes = mockData.featuredMixes.filter(mix => {
    const matchesSearch = mix.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         mix.genre.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === "all" || mix.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const handlePlayTrack = (track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const handleLikeTrack = (trackId) => {
    setLikedTracks(prev => 
      prev.includes(trackId) 
        ? prev.filter(id => id !== trackId)
        : [...prev, trackId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Music <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Portfolio</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Explore my collection of carefully crafted mixes for every occasion and mood.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pb-20">
        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search mixes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-gray-300 text-sm">Filter by genre:</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <Button
                key={genre}
                variant={selectedGenre === genre ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedGenre(genre)}
                className={
                  selectedGenre === genre
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0"
                    : "border-white/20 text-white hover:bg-white/10"
                }
              >
                {genre === "all" ? "All Genres" : genre}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Mix - Currently Playing */}
        {currentTrack && (
          <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-400/30 mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <img 
                  src={currentTrack.artwork}
                  alt={currentTrack.title}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-white font-bold text-xl mb-2">{currentTrack.title}</h3>
                  <p className="text-gray-300 mb-2">{currentTrack.description}</p>
                  <div className="flex items-center justify-center md:justify-start space-x-4 text-sm text-gray-400">
                    <span className="flex items-center">
                      <Music className="w-4 h-4 mr-1" />
                      {currentTrack.genre}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {currentTrack.duration}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    onClick={() => handleLikeTrack(currentTrack.id)}
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/10"
                  >
                    <Heart className={`w-4 h-4 ${likedTracks.includes(currentTrack.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/10"
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/10"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Mix Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMixes.map((mix) => (
            <Card key={mix.id} className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 group">
              <CardContent className="p-0">
                <div className="relative">
                  <img 
                    src={mix.artwork}
                    alt={mix.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-lg flex items-center justify-center">
                    <Button
                      onClick={() => handlePlayTrack(mix)}
                      size="sm"
                      className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
                    >
                      {currentTrack?.id === mix.id && isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <Badge className="absolute top-2 left-2 bg-black/70 text-white">
                    {mix.genre}
                  </Badge>
                  <div className="absolute top-2 right-2">
                    <Button
                      onClick={() => handleLikeTrack(mix.id)}
                      variant="ghost"
                      size="sm"
                      className="bg-black/50 hover:bg-black/70 text-white p-1.5 h-auto"
                    >
                      <Heart className={`w-3 h-3 ${likedTracks.includes(mix.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="text-white font-semibold text-lg mb-2 line-clamp-1">{mix.title}</h3>
                  <p className="text-gray-300 text-sm mb-3 line-clamp-2">{mix.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {mix.duration}
                    </span>
                    <span className="flex items-center">
                      <Music className="w-3 h-3 mr-1" />
                      {mix.genre}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button 
                      onClick={() => handlePlayTrack(mix)}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                      size="sm"
                    >
                      {currentTrack?.id === mix.id && isPlaying ? (
                        <>
                          <Pause className="w-3 h-3 mr-1" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 mr-1" />
                          Play
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-white/20 text-white hover:bg-white/10 px-3"
                    >
                      <Download className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredMixes.length === 0 && (
          <div className="text-center py-12">
            <Music className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-white text-xl font-semibold mb-2">No mixes found</h3>
            <p className="text-gray-300">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Stats Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Music className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{mockData.featuredMixes.length}</div>
            <div className="text-gray-300">Total Mixes</div>
          </div>
          <div className="text-center">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">{likedTracks.length}</div>
            <div className="text-gray-300">Liked Tracks</div>
          </div>
          <div className="text-center">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Download className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-white mb-2">∞</div>
            <div className="text-gray-300">Downloads Available</div>
          </div>
        </div>
      </div>

      {currentTrack && (
        <AudioPlayer 
          track={currentTrack}
          isPlaying={isPlaying}
          onPlayPause={() => setIsPlaying(!isPlaying)}
          onClose={() => {
            setCurrentTrack(null);
            setIsPlaying(false);
          }}
        />
      )}

      <Footer />
    </div>
  );
};

export default Portfolio;