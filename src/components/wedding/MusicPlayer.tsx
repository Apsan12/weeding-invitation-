import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react';
import { Music2, Pause } from 'lucide-react';
import soundtrack from '@/assets/panche-baja-wedding.asset.json';

// Use the local file in Vite development and the managed asset in production.
const MUSIC_URL = import.meta.env.DEV ? '/music.mp3' : soundtrack.url;

export type MusicPlayerHandle = {
  play: () => Promise<void>;
  pause: () => void;
};

type MusicPlayerProps = {
  visible?: boolean;
};

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(function MusicPlayer({ visible = true }, ref) {
  const audio = useRef<HTMLAudioElement>(null);
  const fallbackUsed = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const play = useCallback(async () => {
    const audioElement = audio.current;
    if (!audioElement || loading) return;
    setLoading(true);
    setError(false);
    try {
      await audioElement.play();
      setPlaying(true);
    } catch {
      if (fallbackUsed.current) {
        setError(true);
      } else {
        fallbackUsed.current = true;
        audioElement.src = '/music.mp3';
        audioElement.load();
        try {
          await audioElement.play();
          setPlaying(true);
        } catch {
          setError(true);
          setPlaying(false);
        }
      }
    }
    finally { setLoading(false); }
  }, [loading]);
  const pause = useCallback(() => audio.current?.pause(), []);
  useImperativeHandle(ref, () => ({ play, pause }), [play, pause]);

  async function toggle() {
    if (playing) { audio.current?.pause(); return; }
    await play();
  }

  return <>
    <audio ref={audio} src={MUSIC_URL} preload="none" loop onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    {visible && <div className="music-control">
      {error && <p className="music-error" role="status">Music couldn’t load. Please try again.</p>}
      <button className={`music-button ${playing ? 'is-playing' : ''}`} onClick={toggle} disabled={loading} aria-label={playing ? 'Pause Wedding Music' : 'Play Wedding Music'} aria-pressed={playing}>
        {playing ? <Pause size={17} /> : <Music2 size={17} />}<span>{loading ? 'Loading music…' : playing ? 'Pause Wedding Music' : 'Play Wedding Music'}</span><span className="music-waves" aria-hidden="true"><i /><i /><i /><i /></span>
      </button>
    </div>}
  </>;
});
