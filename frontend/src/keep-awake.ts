import mp4 from "./assets/keep-awake.mp4?inline";
import webm from "./assets/keep-awake.webm?inline";

/** The Screen Wake Lock API only exists in secure contexts (HTTPS or localhost). */
export function wakeLockSupported(): boolean {
  return window.isSecureContext && "wakeLock" in navigator;
}

type AudioSessionNavigator = Navigator & { audioSession?: { type: string } };

/** WebKit only: "ambient" mixes our silent track with the music of other apps instead of stopping it. */
function setAudioSession(type: "ambient" | "auto"): void {
  const session = (navigator as AudioSessionNavigator).audioSession;
  if (session) session.type = type;
}

/**
 * Keeps the screen on, with or without the Screen Wake Lock API.
 *
 * Home Assistant is often opened with an http:// address (the app's internal URL at home), where the API does
 * not exist. Fallback, as NoSleep.js does: play a tiny video, invisible, inline, with a silent audio track.
 *
 * The video must NOT be muted: WebKit (HTMLMediaElement::shouldDisableSleep) and Chromium (VideoWakeLock, for a
 * video this small) both let the screen sleep during a muted video, even though it plays. WebKit also ignores
 * looping videos, hence the jump back before the end instead of `loop`.
 *
 * `assets/keep-awake.{mp4,webm}` (black, 16×16, silent audio, 3 s, 2-3 KB; WebM for browsers without H.264)
 * were made with:
 *   ffmpeg -f lavfi -i color=c=black:s=16x16:r=2 -f lavfi -i anullsrc=r=8000:cl=mono -t 3 \
 *     -c:v libx264 -profile:v baseline -level 3.0 -pix_fmt yuv420p -preset veryslow -crf 51 -tune stillimage \
 *     -c:a aac -b:a 8k -map_metadata -1 -movflags +faststart keep-awake.mp4
 *   ffmpeg -f lavfi -i color=c=black:s=16x16:r=2 -f lavfi -i anullsrc=r=48000:cl=mono -t 3 \
 *     -c:v libvpx -b:v 1k -crf 63 -c:a libopus -b:a 6k -map_metadata -1 keep-awake.webm
 */
export class KeepAwake {
  private wanted = false;
  private lock: WakeLockSentinel | null = null;
  private video: HTMLVideoElement | null = null;

  /** Call from a click: some browsers only play a video after a user gesture. False if refused. */
  async enable(): Promise<boolean> {
    this.wanted = true;
    return this.acquire();
  }

  async disable(): Promise<void> {
    this.wanted = false;
    await this.release();
  }

  /** The browser drops the lock and pauses the video when the page is hidden: take them back. */
  async resume(): Promise<boolean> {
    if (!this.wanted || document.visibilityState !== "visible") return this.wanted;
    return this.acquire();
  }

  private async acquire(): Promise<boolean> {
    if (this.lock && !this.lock.released) return true;
    if (wakeLockSupported()) {
      try {
        const lock = await navigator.wakeLock.request("screen");
        // Disabled in the meantime, or another request (quick double toggle) already got one.
        if (!this.wanted || (this.lock && !this.lock.released)) {
          await lock.release().catch(() => undefined);
          return this.wanted;
        }
        this.lock = lock;
        return true;
      } catch {
        // Refused (battery saver, web app added to the iOS home screen before iOS 18.4…): try the video.
      }
    }
    return this.playVideo();
  }

  private async playVideo(): Promise<boolean> {
    setAudioSession("ambient");
    const video = (this.video ??= createVideo());
    try {
      await video.play();
    } catch (error) {
      console.error("[cookbook] cannot keep the screen on", error);
      await this.disable();
      return false;
    }
    return this.wanted;
  }

  private async release(): Promise<void> {
    const lock = this.lock;
    this.lock = null;
    if (this.video) {
      this.video.pause();
      this.video.remove();
      this.video = null;
      setAudioSession("auto");
    }
    await lock?.release().catch(() => undefined);
  }
}

function createVideo(): HTMLVideoElement {
  const video = document.createElement("video");
  // Never muted, see KeepAwake. Inline: does not go full screen on iPhone.
  video.setAttribute("playsinline", "");
  video.setAttribute("disableremoteplayback", "");
  video.setAttribute("aria-hidden", "true");
  video.tabIndex = -1;
  // In the viewport but invisible: browsers may pause a video they consider off screen.
  video.style.cssText =
    "position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:0.01;pointer-events:none;z-index:-1";
  for (const [src, type] of [
    [mp4, 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"'],
    [webm, 'video/webm; codecs="vp8, opus"'],
  ]) {
    const source = document.createElement("source");
    source.src = src;
    source.type = type;
    video.append(source);
  }
  video.addEventListener("timeupdate", () => {
    if (video.currentTime > 1.5) video.currentTime = Math.random();
  });
  document.body.append(video);
  return video;
}
