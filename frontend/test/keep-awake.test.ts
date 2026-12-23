import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { KeepAwake } from "../src/keep-awake";

function mockWakeLock(request: () => Promise<unknown>) {
  vi.stubGlobal("isSecureContext", true);
  Object.defineProperty(navigator, "wakeLock", { value: { request: vi.fn(request) }, configurable: true });
  return (navigator as unknown as { wakeLock: { request: ReturnType<typeof vi.fn> } }).wakeLock.request;
}

function mockLock() {
  const lock = {
    released: false,
    release: vi.fn(async () => {
      lock.released = true;
    }),
  };
  return lock;
}

const video = () => document.querySelector("video");

function setVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, "visibilityState", { value: state, configurable: true });
}

describe("KeepAwake", () => {
  let play: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  });
  afterEach(() => {
    delete (navigator as { wakeLock?: unknown }).wakeLock;
    delete (navigator as { audioSession?: unknown }).audioSession;
    delete (document as { visibilityState?: unknown }).visibilityState;
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("uses the Wake Lock API when available", async () => {
    const lock = mockLock();
    const request = mockWakeLock(async () => lock);
    const keepAwake = new KeepAwake();

    expect(await keepAwake.enable()).toBe(true);
    expect(request).toHaveBeenCalledWith("screen");
    expect(video()).toBeNull();

    await keepAwake.disable();
    expect(lock.release).toHaveBeenCalled();
  });

  it("plays an invisible video without the Wake Lock API (http://)", async () => {
    const keepAwake = new KeepAwake();

    expect(await keepAwake.enable()).toBe(true);
    const element = video()!;
    expect(play).toHaveBeenCalled();
    // WebKit and Chromium let the screen sleep during a muted video.
    expect(element.muted).toBe(false);
    expect(element.hasAttribute("muted")).toBe(false);
    expect(element.hasAttribute("playsinline")).toBe(true);
    expect(element.hasAttribute("loop")).toBe(false); // WebKit lets the screen sleep on looping videos
    expect([...element.querySelectorAll("source")].map((source) => source.src.slice(0, 22))).toEqual([
      "data:video/mp4;base64,",
      "data:video/webm;base64",
    ]);
    expect(element.style.width).toBe("1px");

    const pause = vi.spyOn(element, "pause");
    await keepAwake.disable();
    expect(pause).toHaveBeenCalled();
    expect(video()).toBeNull();
  });

  it("does not stop the music of other apps on iOS (ambient audio session)", async () => {
    const session = { type: "auto" };
    Object.defineProperty(navigator, "audioSession", { value: session, configurable: true });
    const keepAwake = new KeepAwake();

    await keepAwake.enable();
    expect(session.type).toBe("ambient");

    await keepAwake.disable();
    expect(session.type).toBe("auto");
  });

  it("jumps back before the end of the video instead of looping", async () => {
    await new KeepAwake().enable();
    const element = video()!;
    vi.spyOn(Math, "random").mockReturnValue(0.25);

    element.currentTime = 1;
    element.dispatchEvent(new Event("timeupdate"));
    expect(element.currentTime).toBe(1);

    element.currentTime = 2;
    element.dispatchEvent(new Event("timeupdate"));
    expect(element.currentTime).toBe(0.25);
  });

  it("falls back to the video when the wake lock is refused", async () => {
    mockWakeLock(async () => {
      throw new DOMException("Battery saver", "NotAllowedError");
    });

    expect(await new KeepAwake().enable()).toBe(true);
    expect(play).toHaveBeenCalled();
    expect(video()).not.toBeNull();
  });

  it("gives up when the video cannot play", async () => {
    play.mockRejectedValue(new DOMException("Not allowed", "NotAllowedError"));
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    expect(await new KeepAwake().enable()).toBe(false);
    expect(video()).toBeNull();
  });

  it("takes the lock back when the page is visible again", async () => {
    const first = mockLock();
    const second = mockLock();
    const request = mockWakeLock(async () => (request.mock.calls.length === 1 ? first : second));
    const keepAwake = new KeepAwake();
    await keepAwake.enable();

    // Hidden page: the browser releases the lock.
    first.released = true;
    setVisibility("hidden");
    expect(await keepAwake.resume()).toBe(true);
    expect(request).toHaveBeenCalledTimes(1);

    setVisibility("visible");
    expect(await keepAwake.resume()).toBe(true);
    expect(request).toHaveBeenCalledTimes(2);

    // Still held: no new request.
    expect(await keepAwake.resume()).toBe(true);
    expect(request).toHaveBeenCalledTimes(2);

    await keepAwake.disable();
    expect(second.release).toHaveBeenCalled();
  });

  it("plays the video again when the page is visible again", async () => {
    const keepAwake = new KeepAwake();
    await keepAwake.enable();
    setVisibility("visible");
    expect(await keepAwake.resume()).toBe(true);
    expect(play).toHaveBeenCalledTimes(2);
    expect(document.querySelectorAll("video")).toHaveLength(1);
  });

  it("does nothing on resume when not enabled", async () => {
    const request = mockWakeLock(async () => mockLock());
    expect(await new KeepAwake().resume()).toBe(false);
    expect(request).not.toHaveBeenCalled();
    expect(play).not.toHaveBeenCalled();
  });

  it("releases a lock obtained after being disabled", async () => {
    const lock = mockLock();
    let grant!: (value: unknown) => void;
    mockWakeLock(() => new Promise((resolve) => (grant = resolve)));
    const keepAwake = new KeepAwake();

    const enabled = keepAwake.enable();
    await keepAwake.disable();
    grant(lock);
    expect(await enabled).toBe(false);
    expect(lock.release).toHaveBeenCalled();
  });

  it("keeps a single lock on a quick double toggle", async () => {
    const locks = [mockLock(), mockLock()];
    const grants: ((value: unknown) => void)[] = [];
    mockWakeLock(() => new Promise((resolve) => grants.push(resolve)));
    const keepAwake = new KeepAwake();

    const first = keepAwake.enable();
    await keepAwake.disable();
    const second = keepAwake.enable();
    grants[0](locks[0]);
    grants[1](locks[1]);
    expect(await first).toBe(true);
    expect(await second).toBe(true);
    expect(locks[1].release).toHaveBeenCalled();

    await keepAwake.disable();
    expect(locks[0].release).toHaveBeenCalled();
  });
});
