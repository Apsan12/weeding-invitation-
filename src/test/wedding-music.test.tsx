import { act, render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MusicPlayer, type MusicPlayerHandle } from '@/components/wedding/MusicPlayer';
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
describe('Opt-in wedding music', () => {
  it('does not autoplay or preload the recording', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    const { container } = render(<MusicPlayer />);
    const audio = container.querySelector('audio');
    expect(audio?.autoplay).toBe(false);
    expect(audio?.preload).toBe('none');
    expect(play).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Play Wedding Music' })).toHaveAttribute('aria-pressed', 'false');
  });
  it('plays only after a guest chooses play and can then pause', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    const { container } = render(<MusicPlayer />);
    fireEvent.click(screen.getByRole('button', { name: 'Play Wedding Music' }));
    await waitFor(() => expect(play).toHaveBeenCalledOnce());
    const audio = container.querySelector('audio');
    if (!audio) throw new Error('Missing audio');
    fireEvent.play(audio);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Pause Wedding Music' })).toBeEnabled());
    fireEvent.click(screen.getByRole('button', { name: 'Pause Wedding Music' }));
    expect(pause).toHaveBeenCalledOnce();
    fireEvent.pause(audio);
    expect(screen.getByRole('button', { name: 'Play Wedding Music' })).toHaveAttribute('aria-pressed', 'false');
  });
  it('loops and can start from the invitation-opening gesture', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    const playerRef = createRef<MusicPlayerHandle>();
    const { container } = render(<MusicPlayer ref={playerRef} visible={false} />);
    const audio = container.querySelector('audio');
    expect(audio?.loop).toBe(true);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    await act(async () => { await playerRef.current?.play(); });
    expect(play).toHaveBeenCalledOnce();
  });
});
