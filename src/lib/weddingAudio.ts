// Dedicated Wedding Audio Engine - Bulletproof Force Play & Continuous 2-Song Loop

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  type: "preset" | "custom";
}

// Primary Wedding Playlist (loops continuously 100% automatically: Song 1 -> Song 2 -> Song 1 -> ...)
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

// Optional Instrumental Classics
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
  private audio: HTMLAudioElement | null = null;
  private currentTrack: AudioTrack = WEDDING_TRACKS[0];
  private isPlaying: boolean = false;
  private volume: number = 0.85;
  private isMuted: boolean = false;
  private listeners: Set<AudioListener> = new Set();
  private userInteracted: boolean = false;
  private playbackBlocked: boolean = false;
  private audioContext: AudioContext | null = null;
  private isTransitioning: boolean = false;

  constructor() {
    if (typeof window !== "undefined") {
      this.initAudio();
      this.setupGlobalGestures();
      this.preloadTracks();
    }
  }

  private preloadTracks() {
    try {
      WEDDING_TRACKS.forEach((track) => {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "fetch";
        link.href = track.src;
        document.head.appendChild(link);
      });
    } catch {
      // ignore
    }
  }

  private initAudio() {
    if (this.audio) return;

    // Check localStorage for saved track
    try {
      const saved = localStorage.getItem("wedding_music_track_v3");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.src) {
          this.currentTrack = parsed;
        }
      }
    } catch {
      // ignore
    }

    const audio = new Audio();
    audio.src = this.currentTrack.src;
    // CRITICAL: audio.loop MUST be false so the native 'ended' event fires!
    audio.loop = false;
    audio.preload = "auto";
    audio.volume = this.isMuted ? 0 : this.volume;

    audio.addEventListener("play", () => {
      this.isPlaying = true;
      this.playbackBlocked = false;
      this.isTransitioning = false;
      this.notify();
    });

    audio.addEventListener("pause", () => {
      // If we are actively transitioning tracks or audio reached the end, do not mark as user paused
      if (!audio.ended && !this.isTransitioning) {
        this.isPlaying = false;
        this.notify();
      }
    });

    // 100% AUTOMATIC transition: When song finishes, immediately proceed to next song
    audio.addEventListener("ended", () => {
      console.log("Track finished. Automatically proceeding to next track in 2-song loop...");
      this.nextTrack(true);
    });

    audio.addEventListener("error", () => {
      // Fallback to root /wedding-song.mp3 if /audio/on-this-day.mp3 failed
      if (audio.src.includes("/audio/on-this-day.mp3")) {
        audio.src = "/wedding-song.mp3";
        if (this.userInteracted) {
          audio.play().catch(() => {});
        }
      }
    });

    this.audio = audio;
  }

  private setupGlobalGestures() {
    const unlockAndPlay = () => {
      this.userInteracted = true;
      this.unlockWebAudio();
      if (!this.isPlaying) {
        this.forcePlay();
      }
    };

    // Listen for any user gesture anywhere on the window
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

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((listener) => listener());
  }

  public forcePlay(): Promise<void> {
    this.userInteracted = true;
    this.initAudio();
    this.unlockWebAudio();

    if (!this.audio) return Promise.resolve();

    this.audio.volume = this.isMuted ? 0 : this.volume;

    return this.audio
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
    if (this.audio) {
      this.audio.pause();
      this.isPlaying = false;
      this.notify();
    }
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
    if (this.audio) {
      this.audio.volume = this.isMuted ? 0 : this.volume;
    }
    this.notify();
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.audio) {
      this.audio.volume = this.isMuted ? 0 : this.volume;
    }
    this.notify();
  }

  public setTrack(track: AudioTrack, autoPlay: boolean = true) {
    this.currentTrack = track;
    try {
      localStorage.setItem("wedding_music_track_v3", JSON.stringify(track));
    } catch {
      // ignore
    }

    if (this.audio) {
      this.isTransitioning = true;
      this.audio.src = track.src;

      if (autoPlay || this.isPlaying || this.userInteracted) {
        const playPromise = this.audio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              this.isPlaying = true;
              this.playbackBlocked = false;
              this.isTransitioning = false;
              this.notify();
            })
            .catch((err) => {
              console.warn("Audio play delayed during transition, waiting for canplay:", err);
              const onCanPlay = () => {
                this.audio?.removeEventListener("canplay", onCanPlay);
                this.audio
                  ?.play()
                  .then(() => {
                    this.isPlaying = true;
                    this.playbackBlocked = false;
                    this.isTransitioning = false;
                    this.notify();
                  })
                  .catch(() => {
                    this.isTransitioning = false;
                  });
              };
              this.audio?.addEventListener("canplay", onCanPlay, { once: true });
            });
        }
      } else {
        this.isTransitioning = false;
      }
    }
    this.notify();
  }

  // Cycles strictly through the 2-song wedding playlist (0 -> 1 -> 0 -> 1)
  public nextTrack(autoPlay: boolean = true) {
    const currentIndex = WEDDING_TRACKS.findIndex((t) => t.id === this.currentTrack.id);
    let nextIndex = 0;
    if (currentIndex !== -1) {
      nextIndex = (currentIndex + 1) % WEDDING_TRACKS.length;
    }
    this.setTrack(WEDDING_TRACKS[nextIndex], autoPlay);
  }

  public prevTrack(autoPlay: boolean = true) {
    const currentIndex = WEDDING_TRACKS.findIndex((t) => t.id === this.currentTrack.id);
    let prevIndex = 0;
    if (currentIndex !== -1) {
      prevIndex = (currentIndex - 1 + WEDDING_TRACKS.length) % WEDDING_TRACKS.length;
    }
    this.setTrack(WEDDING_TRACKS[prevIndex], autoPlay);
  }

  public getState() {
    const weddingIndex = WEDDING_TRACKS.findIndex((t) => t.id === this.currentTrack.id);
    return {
      isPlaying: this.isPlaying,
      volume: this.volume,
      isMuted: this.isMuted,
      currentTrack: this.currentTrack,
      playbackBlocked: this.playbackBlocked,
      hasInteracted: this.userInteracted,
      trackIndex: weddingIndex !== -1 ? weddingIndex + 1 : null,
      totalTracks: WEDDING_TRACKS.length,
    };
  }
}

export const weddingAudio = new WeddingAudioController();
