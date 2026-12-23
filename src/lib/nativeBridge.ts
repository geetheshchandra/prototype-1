import { Capacitor, registerPlugin, type PluginListenerHandle } from "@capacitor/core";
import type { ThemeMode } from "../types/curriculum";

interface NativeTtsPluginInterface {
  speak(options: { text: string; rate?: number }): Promise<{ started?: boolean; queued?: boolean }>;
  stop(): Promise<void>;
  setSystemTheme(options: { isLight: boolean; bgColor: string }): Promise<void>;
  addListener(
    eventName: "ttsDone" | "ttsError",
    listenerFunc: () => void
  ): Promise<PluginListenerHandle>;
}

const NativeTts = registerPlugin<NativeTtsPluginInterface>("NativeTts");

const THEME_BAR_COLORS: Record<ThemeMode, { isLight: boolean; bgColor: string }> = {
  day: { isLight: true, bgColor: "#F4EDE0" },
  dusk: { isLight: false, bgColor: "#1C1915" },
  amber: { isLight: false, bgColor: "#1F1912" },
};

let doneHandle: PluginListenerHandle | null = null;
let errHandle: PluginListenerHandle | null = null;

async function clearNativeListeners() {
  if (doneHandle) {
    await doneHandle.remove().catch(() => {});
    doneHandle = null;
  }
  if (errHandle) {
    await errHandle.remove().catch(() => {});
    errHandle = null;
  }
}

export async function speakText(
  text: string,
  onDone: () => void,
  onUnavailable?: () => void
): Promise<boolean> {
  if (Capacitor.isNativePlatform()) {
    try {
      await clearNativeListeners();
      doneHandle = await NativeTts.addListener("ttsDone", () => {
        onDone();
      });
      errHandle = await NativeTts.addListener("ttsError", () => {
        onDone();
      });
      await NativeTts.speak({ text, rate: 0.96 });
      return true;
    } catch {
      onUnavailable?.();
      onDone();
      return false;
    }
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.96;
    utter.onend = onDone;
    utter.onerror = onDone;
    window.speechSynthesis.speak(utter);
    return true;
  }

  onUnavailable?.();
  onDone();
  return false;
}

export function stopSpeech(): void {
  if (Capacitor.isNativePlatform()) {
    void clearNativeListeners();
    void NativeTts.stop().catch(() => {});
    return;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function syncSystemBars(theme: ThemeMode): void {
  if (!Capacitor.isNativePlatform()) return;
  const cfg = THEME_BAR_COLORS[theme] ?? THEME_BAR_COLORS.day;
  void NativeTts.setSystemTheme(cfg).catch(() => {});
}
