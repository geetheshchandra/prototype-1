package com.geetheshchandra.prototype1;

import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onCreate(Bundle savedInstanceState) {
    registerPlugin(NativeTtsPlugin.class);
    super.onCreate(savedInstanceState);

    View contentView = findViewById(android.R.id.content);
    if (contentView != null) {
      ViewCompat.setOnApplyWindowInsetsListener(contentView, (v, windowInsets) -> {
        Insets insets = windowInsets.getInsets(
          WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
        );
        v.setPadding(insets.left, insets.top, insets.right, insets.bottom);
        return WindowInsetsCompat.CONSUMED;
      });
      ViewCompat.requestApplyInsets(contentView);
    }

    // Default to Day Paper appearance (warm cream background + dark status bar icons)
    applySystemBarsAppearance(true, "#F4EDE0");
  }

  public void applySystemBarsAppearance(boolean isLightBackground, String bgHex) {
    Window window = getWindow();
    if (window == null) return;
    int parsedColor = Color.parseColor(bgHex);
    View decorView = window.getDecorView();
    decorView.setBackgroundColor(parsedColor);
    View contentView = findViewById(android.R.id.content);
    if (contentView != null) {
      contentView.setBackgroundColor(parsedColor);
    }
    window.setStatusBarColor(parsedColor);
    window.setNavigationBarColor(parsedColor);

    WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, decorView);
    if (controller != null) {
      controller.setAppearanceLightStatusBars(isLightBackground);
      controller.setAppearanceLightNavigationBars(isLightBackground);
    }
  }
}
