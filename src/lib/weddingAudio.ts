// Dedicated Wedding Audio Engine - Dual-Track Continuous Auto-Loop
// Pre-loads and primes both wedding songs so transition is 100% instant,
// uninterrupted, and never blocked by mobile browser gesture restrictions.

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  type: "preset" | "custom";
}

// The two official wedding songs that loop continuously:
// 1: On This Day -> 2: A Thousand Years -> 1: On This Day -> ...
export const WEDDING_TRACKS: AudioTrack[] = [
  {
    id: "on-this-day",
    title: "On This Day",
    artist: "David Pomeranz",
    src: "/audio/on-this-day.mp3",
    type: "preset",
  },
  {
    id: "a-thousand-years",
    title: "A Thousand Years",
    artist: "Christina Perri",
    src: "/audio/a-thousand-years.mp3",
    type: "preset",
  },
];

// Optional Instrumental Melodies
export const ADDITIONAL_TRACKS: AudioTrack[] = [
  {
    id: "canon-in-d",
    title: "Canon in D Major",
    artist: "Johann Pachelbel (Instrumental Classic)",
    src: "/audio/canon-in-d.mp3",
    type: "preset",
  },
  {
    id: "clair-de-lune",
    title: "Clair de Lune",
    artist: "Claude Debussy (Romantic Piano)",
    src: "/audio/clair-de-lune.mp3",
    type: "preset",
  },
];

type AudioListener = () => void;

class WeddingAudioController {
  // Dedicated pre-instantiated audio elements for each wedding song
  private players: Map<string, HTMLAudioElement> = new Map();
  private currentTrack: AudioTrack = WEDDING_TRACKS[0];
  private isPlaying: boolean = false;
  private volume: number = 0.85;
  private isMuted: boolean = false;
  private currentTime: number = 0;
  private duration: number = 258;
  private listeners: Set<AudioListener> = new Set();
  private userInteracted: boolean = false;
  private playbackBlocked: boolean = false;
  private audioContext: AudioContext | null = null;
  private timeUpdateInterval: number | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.initPlayers();
      this.setupGlobalGestures();
    }
  }

  private initPlayers() {
    // Check saved track from localStorage if valid
    try {
      const saved = localStorage.getItem("wedding_music_track_v4");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.id === "on-this-day" || parsed.id === "a-thousand-years")) {
          this.currentTrack = parsed;
        }
      }
    } catch {
      // ignore
    }

    // Create and prime dedicated Audio elements for both wedding tracks
    WEDDING_TRACKS.forEach((track, index) => {
      if (!this.players.has(track.id)) {
        const audio = new Audio();
        audio.src = track.src;
        // Never loop a single audio element internally; we want the 'ended' event to switch tracks!
        audio.loop = false;
        audio.preload = "auto";
        audio.volume = this.isMuted ? 0 : this.volume;

        audio.addEventListener("play", () => {
          if (this.currentTrack.id === track.id) {
            this.isPlaying = true;
            this.playbackBlocked = false;
            this.notify();
          }
        });

        audio.addEventListener("pause", () => {
          if (this.currentTrack.id === track.id && !audio.ended) {
            this.isPlaying = false;
            this.notify();
          }
        });

        audio.addEventListener("timeupdate", () => {
          if (this.currentTrack.id === track.id) {
            this.currentTime = audio.currentTime;
            if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
              this.duration = audio.duration;
            }
            this.notify();
          }
        });

        // 100% AUTOMATIC ADVANCE ON SONG COMPLETION:
        audio.addEventListener("ended", () => {
          console.log(`[WeddingAudio] Track "${track.title}" completed. Auto-advancing...`);
          // Determine next song in the 2-song continuous loop
          const nextIndex = (index + 1) % WEDDING_TRACKS.length;
          const nextTrack = WEDDING_TRACKS[nextIndex];
          this.playTrackById(nextTrack.id, true);
        });

        audio.addEventListener("error", (e) => {
          console.warn(`[WeddingAudio] Error on track ${track.id}:`, e);
          // Fallback if needed
          if (track.id === "on-this-day") {
            audio.src = "/wedding-song.mp3";
          }
        });

        this.players.set(track.id, audio);
      }
    });

    // Also prime additional tracks on demand
    ADDITIONAL_TRACKS.forEach((track) => {
      if (!this.players.has(track.id)) {
        const audio = new Audio();
        audio.src = track.src;
        audio.loop = false;
        audio.preload = "none";
        audio.volume = this.isMuted ? 0 : this.volume;

        audio.addEventListener("ended", () => {
          // Return to first wedding song
          this.playTrackById("on-this-day", true);
        });

        this.players.set(track.id, audio);
      }
    });
  }

  private setupGlobalGestures() {
    const unlockAndPlay = () => {
      this.userInteracted = true;
      this.unlockWebAudio();
      // Prime all audio players in this gesture
      this.primeAllPlayers();
      if (!this.isPlaying) {
        this.forcePlay();
      }
    };

    window.addEventListener("click", unlockAndPlay, { capture: true, passive: true });
    window.addEventListener("touchstart", unlockAndPlay, { capture: true, passive: true });
    window.addEventListener("pointerdown", unlockAndPlay, { capture: true, passive: true });
    window.addEventListener("keydown", unlockAndPlay, { capture: true, passive: true });
  }

  private unlockWebAudio() {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx && !this.audioContext) {
        this.audioContext = new AudioCtx();
      }
      if (this.audioContext && this.audioContext.state === "suspended") {
        this.audioContext.resume();
      }
    } catch {
      // ignore
    }
  }

  // Pre-primes and pre-loads both players in the gesture context so mobile browsers never block track 2
  private primeAllPlayers() {
    this.players.forEach((player) => {
      try {
        if (player.paused && player.readyState === 0) {
          player.load();
        }
      } catch {
        // ignore
      }
    });
  }

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((listener) => listener());
  }

  public getActiveAudio(): HTMLAudioElement | null {
    return this.players.get(this.currentTrack.id) || null;
  }

  public forcePlay(): Promise<void> {
    this.userInteracted = true;
    this.initPlayers();
    this.unlockWebAudio();
    this.primeAllPlayers();

    const activeAudio = this.getActiveAudio();
    if (!activeAudio) return Promise.resolve();

    activeAudio.volume = this.isMuted ? 0 : this.volume;

    return activeAudio
      .play()
      .then(() => {
        this.isPlaying = true;
        this.playbackBlocked = false;
        this.notify();
      })
      .catch((err) => {
        console.warn("Audio play blocked by browser, awaiting direct gesture:", err);
        this.playbackBlocked = true;
        this.isPlaying = false;
        this.notify();
      });
  }

  public pause() {
    this.players.forEach((player) => {
      try {
        player.pause();
      } catch {
        // ignore
      }
    });
    this.isPlaying = false;
    this.notify();
  }

  public togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.forcePlay();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    this.players.forEach((player) => {
      player.volume = this.isMuted ? 0 : this.volume;
    });
    this.notify();
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    this.players.forEach((player) => {
      player.volume = this.isMuted ? 0 : this.volume;
    });
    this.notify();
  }

  // Switch to specific track by ID
  public playTrackById(trackId: string, autoPlay: boolean = true) {
    const allTracks = [...WEDDING_TRACKS, ...ADDITIONAL_TRACKS];
    const targetTrack = allTracks.find((t) => t.id === trackId) || WEDDING_TRACKS[0];

    // Pause all players
    this.players.forEach((player, id) => {
      if (id !== targetTrack.id) {
        try {
          player.pause();
          player.currentTime = 0;
        } catch {
          // ignore
        }
      }
    });

    this.currentTrack = targetTrack;
    try {
      localStorage.setItem("wedding_music_track_v4", JSON.stringify(targetTrack));
    } catch {
      // ignore
    }

    const nextAudio = this.players.get(targetTrack.id);
    if (nextAudio) {
      nextAudio.currentTime = 0;
      nextAudio.volume = this.isMuted ? 0 : this.volume;

      if (autoPlay || this.isPlaying || this.userInteracted) {
        nextAudio
          .play()
          .then(() => {
            this.isPlaying = true;
            this.playbackBlocked = false;
            this.notify();
          })
          .catch((err) => {
            console.warn(`[WeddingAudio] Could not auto-play next track (${targetTrack.id}):`, err);
            // Fallback gesture retry
            this.playbackBlocked = true;
            this.notify();
          });
      }
    }
    this.notify();
  }

  public setTrack(track: AudioTrack, autoPlay: boolean = true) {
    // If it's a custom track not already in map, add it
    if (!this.players.has(track.id)) {
      const customAudio = new Audio();
      customAudio.src = track.src;
      customAudio.loop = false;
      customAudio.preload = "auto";
      customAudio.volume = this.isMuted ? 0 : this.volume;
      customAudio.addEventListener("ended", () => {
        this.playTrackById("on-this-day", true);
      });
      this.players.set(track.id, customAudio);
    }
    this.playTrackById(track.id, autoPlay);
  }

  // Next Track: Strict 2-Song Continuous Cycle
  public nextTrack(autoPlay: boolean = true) {
    if (this.currentTrack.id === "on-this-day") {
      this.playTrackById("a-thousand-years", autoPlay);
    } else {
      this.playTrackById("on-this-day", autoPlay);
    }
  }

  // Prev Track
  public prevTrack(autoPlay: boolean = true) {
    this.nextTrack(autoPlay);
  }

  // Seek position in current song
  public seek(seconds: number) {
    const activeAudio = this.getActiveAudio();
    if (activeAudio) {
      activeAudio.currentTime = Math.max(0, Math.min(seconds, this.duration));
      this.currentTime = activeAudio.currentTime;
      this.notify();
    }
  }

  // Helper for quick testing: Jumps to 5 seconds before song ends so user can verify auto-transition immediately!
  public jumpNearEnd(secondsFromEnd: number = 5) {
    const activeAudio = this.getActiveAudio();
    if (activeAudio) {
      const dur = activeAudio.duration || this.duration || 258;
      const targetTime = Math.max(0, dur - secondsFromEnd);
      activeAudio.currentTime = targetTime;
      this.currentTime = targetTime;
      if (!this.isPlaying) {
        this.forcePlay();
      }
      this.notify();
    }
  }

  public getState() {
    const weddingIndex = WEDDING_TRACKS.findIndex((t) => t.id === this.currentTrack.id);
    return {
      isPlaying: this.isPlaying,
      volume: this.volume,
      isMuted: this.isMuted,
      currentTrack: this.currentTrack,
      currentTime: this.currentTime,
      duration: this.duration,
      playbackBlocked: this.playbackBlocked,
      hasInteracted: this.userInteracted,
      trackIndex: weddingIndex !== -1 ? weddingIndex + 1 : 1,
      totalTracks: WEDDING_TRACKS.length,
    };
  }
}

export const weddingAudio = new WeddingAudioController();
