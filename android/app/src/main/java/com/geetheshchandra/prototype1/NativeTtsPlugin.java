package com.geetheshchandra.prototype1;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@CapacitorPlugin(name = "NativeTts")
public class NativeTtsPlugin extends Plugin {
  private TextToSpeech tts;
  private boolean ttsReady = false;
  private String pendingText = null;
  private float pendingRate = 0.96f;
  private String lastUtteranceId = null;

  @Override
  public void load() {
    initTts();
  }

  private void initTts() {
    if (tts != null) return;
    tts = new TextToSpeech(getContext(), status -> {
      if (status == TextToSpeech.SUCCESS) {
        int res = tts.setLanguage(Locale.US);
        if (res == TextToSpeech.LANG_MISSING_DATA || res == TextToSpeech.LANG_NOT_SUPPORTED) {
          tts.setLanguage(Locale.getDefault());
        }
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
          @Override
          public void onStart(String utteranceId) {}

          @Override
          public void onDone(String utteranceId) {
            if (lastUtteranceId != null && lastUtteranceId.equals(utteranceId)) {
              JSObject ret = new JSObject();
              ret.put("utteranceId", utteranceId);
              notifyListeners("ttsDone", ret);
            }
          }

          @Override
          public void onError(String utteranceId) {
            JSObject ret = new JSObject();
            ret.put("utteranceId", utteranceId);
            notifyListeners("ttsError", ret);
          }
        });
        ttsReady = true;
        if (pendingText != null) {
          String textToSpeak = pendingText;
          float rateToUse = pendingRate;
          pendingText = null;
          speakInternal(textToSpeak, rateToUse);
        }
      }
    });
  }

  private List<String> splitChunks(String text, int maxLen) {
    List<String> chunks = new ArrayList<>();
    int start = 0;
    while (start < text.length()) {
      int end = Math.min(text.length(), start + maxLen);
      if (end < text.length()) {
        int space = text.lastIndexOf(' ', end);
        if (space > start) end = space + 1;
      }
      chunks.add(text.substring(start, end).trim());
      start = end;
    }
    return chunks;
  }

  private void speakInternal(String text, float rate) {
    if (tts == null || !ttsReady) return;
    tts.setSpeechRate(rate);
    List<String> chunks = splitChunks(text, 3200);
    for (int i = 0; i < chunks.size(); i++) {
      String chunk = chunks.get(i);
      if (chunk.isEmpty()) continue;
      String utteranceId = UUID.randomUUID().toString();
      if (i == chunks.size() - 1) {
        lastUtteranceId = utteranceId;
      }
      Bundle params = new Bundle();
      int queueMode = i == 0 ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD;
      tts.speak(chunk, queueMode, params, utteranceId);
    }
  }

  @PluginMethod
  public void speak(PluginCall call) {
    String text = call.getString("text", "");
    Float rateObj = call.getFloat("rate", 0.96f);
    float rate = rateObj != null ? rateObj : 0.96f;

    if (text == null || text.trim().isEmpty()) {
      call.reject("Text is required");
      return;
    }

    if (tts == null) {
      initTts();
    }

    if (!ttsReady) {
      pendingText = text;
      pendingRate = rate;
      call.resolve(new JSObject().put("queued", true));
      return;
    }

    speakInternal(text, rate);
    call.resolve(new JSObject().put("started", true));
  }

  @PluginMethod
  public void stop(PluginCall call) {
    pendingText = null;
    lastUtteranceId = null;
    if (tts != null && ttsReady) {
      tts.stop();
    }
    call.resolve();
  }

  @PluginMethod
  public void setSystemTheme(PluginCall call) {
    boolean isLight = Boolean.TRUE.equals(call.getBoolean("isLight", true));
    String bgColor = call.getString("bgColor", "#F4EDE0");
    if (getActivity() instanceof MainActivity) {
      getActivity().runOnUiThread(() ->
        ((MainActivity) getActivity()).applySystemBarsAppearance(isLight, bgColor)
      );
    }
    call.resolve();
  }

  @Override
  protected void handleOnDestroy() {
    if (tts != null) {
      tts.stop();
      tts.shutdown();
      tts = null;
      ttsReady = false;
    }
    super.handleOnDestroy();
  }
}
