import React, { useState, useEffect, useRef } from "react";
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  Music,
  Upload,
  Check,
  Disc3,
  Sparkles,
  Info,
  Radio,
  SkipForward,
  Repeat,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import {
  weddingAudio,
  WEDDING_TRACKS,
  ADDITIONAL_TRACKS,
  AudioTrack,
} from "@/lib/weddingAudio";

interface MusicPlayerProps {
  autoPlayTrigger?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlayTrigger }) => {
  const [audioState, setAudioState] = useState(() => weddingAudio.getState());
  const [customUrl, setCustomUrl] = useState<string>("");
  const [customTitle, setCustomTitle] = useState<string>("");
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [showPromptBanner, setShowPromptBanner] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Subscribe to central weddingAudio controller updates
  useEffect(() => {
    const unsubscribe = weddingAudio.subscribe(() => {
      setAudioState(weddingAudio.getState());
    });
    return unsubscribe;
  }, []);

  // When autoPlayTrigger changes (e.g. envelope opens), force play
  useEffect(() => {
    if (autoPlayTrigger) {
      weddingAudio.forcePlay();
    }
  }, [autoPlayTrigger]);

  // If audio is not playing after 2 seconds, show a gentle floating play banner
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!weddingAudio.getState().isPlaying) {
        setShowPromptBanner(true);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Hide banner once playing
  useEffect(() => {
    if (audioState.isPlaying) {
      setShowPromptBanner(false);
    }
  }, [audioState.isPlaying]);

  const handleTogglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    weddingAudio.togglePlay();
  };

  const handleForcePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    weddingAudio.forcePlay();
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    weddingAudio.toggleMute();
  };

  const handleNextTrack = (e: React.MouseEvent) => {
    e.stopPropagation();
    weddingAudio.nextTrack();
  };

  const handleSelectTrack = (track: AudioTrack) => {
    weddingAudio.setTrack(track);
  };

  const handleApplyCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;
    const newTrack: AudioTrack = {
      id: `custom-${Date.now()}`,
      title: customTitle.trim() || "Custom Wedding Song",
      artist: "Selected Track",
      src: customUrl.trim(),
      type: "custom",
    };
    weddingAudio.setTrack(newTrack);
    setIsSettingsOpen(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    const fileName = file.name.replace(/\.[^/.]+$/, "");

    const newTrack: AudioTrack = {
      id: `file-${Date.now()}`,
      title: fileName,
      artist: "Local Audio File",
      src: fileUrl,
      type: "custom",
    };

    weddingAudio.setTrack(newTrack);
    setIsSettingsOpen(false);
  };

  const { isPlaying, volume, isMuted, currentTrack } = audioState;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <>
      {/* Gentle Floating Notification if browser prevented autoplay */}
      {showPromptBanner && !isPlaying && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-bounce max-w-sm px-3 select-none">
          <button
            onClick={handleForcePlay}
            className="flex items-center gap-2 bg-[#122334]/95 text-white px-4 py-2 rounded-full shadow-2xl border border-amber-300/60 backdrop-blur-md hover:scale-105 transition-all text-xs font-serif tracking-wide cursor-pointer"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </span>
            <span className="text-amber-200 font-semibold">▶ Tap to Play:</span>
            <span className="truncate max-w-[170px]">{currentTrack.title}</span>
          </button>
        </div>
      )}

      {/* Floating Audio Controller in bottom right */}
      <div className="fixed bottom-4 right-4 z-40 select-none">
        <div className="flex items-center gap-2 bg-[#122334]/95 hover:bg-[#122334] text-white p-1.5 pl-2 pr-2.5 rounded-full shadow-elevated backdrop-blur-md border border-amber-400/40 transition-all duration-300">
          {/* Spinning Vinyl Record Button */}
          <button
            onClick={handleTogglePlay}
            aria-label={isPlaying ? "Pause wedding music" : "Force play wedding music"}
            title={isPlaying ? "Pause music" : "Play music"}
            className="relative flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-tr from-amber-700 via-amber-500 to-amber-200 p-0.5 shadow-md group cursor-pointer"
          >
            {/* Spinning disc */}
            <div
              className={`w-full h-full rounded-full bg-[#1e293b] flex items-center justify-center border border-amber-300/40 relative overflow-hidden ${
                isPlaying ? "animate-spin-slow" : "ring-2 ring-amber-400/80 animate-pulse"
              }`}
            >
              {/* Concentric record grooves */}
              <div className="absolute inset-1 rounded-full border border-white/10" />
              <div className="absolute inset-2.5 rounded-full border border-white/10" />
              {/* Center label */}
              <div className="w-3.5 h-3.5 rounded-full bg-amber-400 flex items-center justify-center shadow-inner">
                <div className="w-1 h-1 rounded-full bg-black/80" />
              </div>
            </div>

            {/* Play/Pause Overlay indicator */}
            <div
              className={`absolute inset-0 rounded-full bg-black/40 flex items-center justify-center transition-opacity ${
                isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
              }`}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 text-white fill-white" />
              ) : (
                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
              )}
            </div>

            {/* Rising floating musical notes when playing */}
            {isPlaying && (
              <>
                <span className="absolute -top-1 left-2 text-amber-200 text-xs font-bold pointer-events-none animate-music-note-1">
                  ♪
                </span>
                <span className="absolute -top-2 right-1 text-amber-300 text-xs font-bold pointer-events-none animate-music-note-2">
                  ♫
                </span>
              </>
            )}
          </button>

          {/* Track Info & Animated Equalizer */}
          <div
            onClick={handleTogglePlay}
            className="cursor-pointer max-w-[130px] sm:max-w-[180px] truncate flex flex-col justify-center"
          >
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-serif tracking-wide text-amber-200 font-semibold truncate leading-tight">
                {currentTrack.title}
              </span>
              {/* Mini Equalizer Bars */}
              {isPlaying ? (
                <div className="flex items-end gap-[2px] h-3 w-3 shrink-0">
                  <span className="w-[2px] bg-amber-300 rounded-full animate-sound-1" />
                  <span className="w-[2px] bg-amber-300 rounded-full animate-sound-2" />
                  <span className="w-[2px] bg-amber-300 rounded-full animate-sound-3" />
                </div>
              ) : (
                <span className="text-[9px] text-amber-300 font-bold bg-amber-500/20 px-1 py-0.5 rounded leading-none">
                  ▶ Tap Play
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-[9px] text-white/70 truncate leading-tight">
              <span className="truncate">{currentTrack.artist}</span>
              <span
                className="text-amber-300 font-mono text-[8px] bg-amber-400/20 px-1 py-0.5 rounded flex items-center gap-0.5 shrink-0"
                title="Continuous 2-song wedding loop"
              >
                <Repeat className="w-2.5 h-2.5 text-amber-300" />
                {audioState.trackIndex ? `${audioState.trackIndex}/2` : "Loop"}
              </span>
            </div>
          </div>

          {/* Volume / Mute button */}
          <button
            onClick={handleToggleMute}
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            title={isMuted ? "Unmute" : "Mute"}
            className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-red-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-200" />
            )}
          </button>

          {/* Next Song Button (Optional manual skip - auto-advances naturally) */}
          <button
            onClick={handleNextTrack}
            aria-label="Skip to next song early (Plays automatically if not clicked)"
            title="Skip to next song (Plays automatically)"
            className="p-1 rounded-full text-white/80 hover:text-amber-200 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          {/* Settings / Change Song Button */}
          <button
            onClick={() => setIsSettingsOpen(true)}
            aria-label="Music settings and track list"
            title="Music Settings"
            className="flex items-center gap-1 pl-1.5 pr-2 py-1 rounded-full text-[10px] font-sans font-medium bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/30 transition-all cursor-pointer"
          >
            <Music className="w-3 h-3" />
            <span className="hidden sm:inline">Tracks</span>
          </button>
        </div>
      </div>

      {/* Music Settings & Track Dialog */}
      <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
        <DialogContent className="max-w-md sm:max-w-lg bg-[#f9fafb] text-[#122334] border border-[#cbd5e1] shadow-elevated rounded-2xl p-6">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="font-serif text-2xl text-primary font-bold">
                  Wedding Background Music
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  Select a melody or control volume
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* Volume Slider & Big Play/Pause status */}
          <div className="bg-white p-3.5 rounded-xl border border-border shadow-sm flex flex-col gap-3 mt-2">
            <div className="flex items-center justify-between">
              <button
                onClick={handleTogglePlay}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-all cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-white" /> Pause Music
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-white" /> Play Music Now
                  </>
                )}
              </button>
              <div className="flex items-center gap-1 text-xs text-primary font-medium">
                <Radio className={`w-3.5 h-3.5 ${isPlaying ? "text-green-600 animate-pulse" : "text-muted-foreground"}`} />
                <span>{isPlaying ? "Currently Playing" : "Paused"}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1 border-t border-border">
              <button
                onClick={handleToggleMute}
                className="text-primary hover:text-accent transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-red-500" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>
              <div className="flex-1">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>Volume</span>
                  <span>{isMuted ? "0%" : `${Math.round(volume * 100)}%`}</span>
                </div>
                <Slider
                  value={[isMuted ? 0 : volume * 100]}
                  min={0}
                  max={100}
                  step={1}
                  onValueChange={(vals) => {
                    weddingAudio.setVolume(vals[0] / 100);
                  }}
                  className="w-full"
                />
              </div>
            </div>

            {/* Song Timeline & Immediate Auto-Transition Test */}
            <div className="pt-2 border-t border-border flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-primary truncate max-w-[170px]">
                  {currentTrack.title}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {formatTime(audioState.currentTime || 0)} / {formatTime(audioState.duration || 258)}
                </span>
              </div>
              <Slider
                value={[audioState.currentTime || 0]}
                min={0}
                max={audioState.duration || 258}
                step={1}
                onValueChange={(vals) => {
                  weddingAudio.seek(vals[0]);
                }}
                className="w-full"
              />
              <div className="flex justify-end pt-0.5">
                <button
                  type="button"
                  onClick={() => weddingAudio.jumpNearEnd(5)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 border border-amber-300 text-[11px] font-semibold transition-all cursor-pointer shadow-xs"
                  title="Fast-forward to the final 5 seconds to test that it automatically proceeds to the next song without clicking anything"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Test Auto-Switch (Jump to last 5s)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tabs for track list & instructions */}
          <Tabs defaultValue="presets" className="w-full mt-3">
            <TabsList className="grid grid-cols-3 w-full bg-muted/60 p-1 rounded-xl">
              <TabsTrigger value="presets" className="text-xs font-medium">
                🎶 Track List
              </TabsTrigger>
              <TabsTrigger value="how-to" className="text-xs font-medium">
                📖 Information
              </TabsTrigger>
              <TabsTrigger value="custom" className="text-xs font-medium">
                ✨ Custom File
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: Presets */}
            <TabsContent value="presets" className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs px-0.5">
                <span className="font-semibold text-foreground flex items-center gap-1.5">
                  <Repeat className="w-3.5 h-3.5 text-primary" />
                  Continuous 2-Song Wedding Loop:
                </span>
                <span className="text-[10px] bg-primary/10 text-primary font-medium px-2 py-0.5 rounded-full">
                  Auto-loops 1 🔁 2
                </span>
              </div>

              <div className="space-y-2">
                {WEDDING_TRACKS.map((track, idx) => {
                  const isSelected = currentTrack.id === track.id;
                  return (
                    <button
                      key={track.id}
                      onClick={() => handleSelectTrack(track)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-primary/10 border-primary text-primary font-medium shadow-sm ring-1 ring-primary/30"
                          : "bg-white hover:bg-muted/40 border-border text-foreground"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-serif text-xs font-bold ${
                            isSelected
                              ? "bg-primary text-white"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {isSelected && isPlaying ? (
                            <Disc3 className="w-4 h-4 animate-spin-slow" />
                          ) : (
                            <span>{idx + 1}</span>
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-semibold">{track.title}</div>
                          <div className="text-xs text-muted-foreground">
                            {track.artist}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {isSelected ? (
                          <div className="flex items-center gap-1 text-xs text-primary font-semibold">
                            <Check className="w-4 h-4" />
                            <span>Playing</span>
                          </div>
                        ) : (
                          <span className="text-[10px] text-muted-foreground hover:text-foreground">
                            Tap to play
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Optional Classical Melodies */}
              <div className="pt-2 border-t border-border mt-3">
                <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block mb-2 px-0.5">
                  Optional Classical Melodies
                </span>
                <div className="space-y-1.5">
                  {ADDITIONAL_TRACKS.map((track) => {
                    const isSelected = currentTrack.id === track.id;
                    return (
                      <button
                        key={track.id}
                        onClick={() => handleSelectTrack(track)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-left transition-all cursor-pointer text-xs ${
                          isSelected
                            ? "bg-primary/10 border-primary text-primary font-medium"
                            : "bg-white/80 hover:bg-muted/30 border-border/80 text-foreground"
                        }`}
                      >
                        <div>
                          <div className="font-medium">{track.title}</div>
                          <div className="text-[11px] text-muted-foreground">{track.artist}</div>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-primary" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: Info */}
            <TabsContent value="how-to" className="space-y-3 pt-2 text-sm">
              <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 font-semibold text-amber-900">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>Continuous 2-Song Wedding Loop</span>
                </div>
                <p className="text-xs text-amber-800/90 leading-relaxed">
                  The player automatically plays <strong>&ldquo;On This Day&rdquo;</strong> (David Pomeranz), and as soon as it ends, immediately proceeds to <strong>&ldquo;A Thousand Years&rdquo;</strong> (Christina Perri). When that finishes, it loops back seamlessly so romantic music plays throughout your guests&rsquo; visit!
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex gap-2.5 p-2.5 bg-white rounded-lg border border-border">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary font-bold text-xs shrink-0">
                    ✓
                  </span>
                  <div>
                    <span className="font-semibold text-foreground">
                      Auto-play Unlocked on Open
                    </span>
                    <p className="text-muted-foreground mt-0.5">
                      Because mobile browsers require a tap to activate sound, clicking the &ldquo;Open&rdquo; seal instantly starts the song with no extra taps required.
                    </p>
                  </div>
                </div>

                <div className="flex gap-2.5 p-2.5 bg-white rounded-lg border border-border">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 text-primary font-bold text-xs shrink-0">
                    ✓
                  </span>
                  <div>
                    <span className="font-semibold text-foreground">
                      Floating Vinyl Controls
                    </span>
                    <p className="text-muted-foreground mt-0.5">
                      Guests can mute or pause anytime using the gold vinyl player in the bottom right corner.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: Custom Song */}
            <TabsContent value="custom" className="space-y-4 pt-2">
              <div className="bg-white p-3.5 rounded-xl border border-border">
                <span className="font-semibold text-xs text-foreground block mb-1">
                  Preview Another Song from your Device
                </span>
                <p className="text-xs text-muted-foreground mb-3">
                  Upload an audio file to test it right now in your browser:
                </p>
                <input
                  type="file"
                  accept="audio/*"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 text-primary text-xs font-medium transition-colors cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Choose Audio File (.mp3, .m4a, .wav)</span>
                </button>
              </div>

              <form
                onSubmit={handleApplyCustomUrl}
                className="bg-white p-3.5 rounded-xl border border-border space-y-2.5"
              >
                <span className="font-semibold text-xs text-foreground block">
                  Or Paste an Online MP3 URL
                </span>
                <input
                  type="text"
                  placeholder="Song Title (e.g. A Thousand Years)"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-input focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://example.com/my-song.mp3"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    className="flex-1 text-xs px-3 py-2 rounded-lg border border-input focus:outline-none focus:ring-1 focus:ring-primary font-mono"
                  />
                  <button
                    type="submit"
                    disabled={!customUrl.trim()}
                    className="px-3 py-2 rounded-lg bg-primary text-white text-xs font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </form>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MusicPlayer;
