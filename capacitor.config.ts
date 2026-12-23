import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.geetheshchandra.prototype1",
  appName: "Prototype 1",
  webDir: "dist",
  server: {
    hostname: "prototype1.app",
    androidScheme: "https",
  },
  plugins: {
    SystemBars: {
      insetsHandling: "disable",
      style: "LIGHT",
    },
  },
};

export default config;
