import { Config } from "@remotion/cli/config";

// H.264 + yuv420p: compatible con Instagram, TikTok, LinkedIn, YouTube y X.
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setCrf(20);
Config.setColorSpace("bt709");
Config.setOverwriteOutput(true);

// Entornos sin acceso a remotion.media (p. ej. sesiones en la nube): usa un Chrome ya instalado.
// Ej.: REMOTION_BROWSER_EXECUTABLE=/opt/pw-browsers/chromium
if (process.env.REMOTION_BROWSER_EXECUTABLE) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE);
}
