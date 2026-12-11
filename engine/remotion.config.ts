import { Config } from "@remotion/cli/config";

// H.264 + yuv420p: compatible con Instagram, TikTok, LinkedIn, YouTube y X.
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setCrf(20);
Config.setColorSpace("bt709");
Config.setOverwriteOutput(true);
// WebGL (plantilla three): ANGLE evita cuadros negros del canvas 3D en Chrome headless (Windows).
Config.setChromiumOpenGlRenderer("angle");

// Entornos sin acceso a remotion.media (p. ej. sesiones en la nube): usa un navegador ya instalado.
// Debe ser chrome-headless-shell, NO el Chromium completo: el completo captura a veces cuadros a medio
// dibujar (imagen duplicada a media altura; 5 de 100 cuadros en la prueba del 2026-12-10, 0 con el shell).
// Ej.: REMOTION_BROWSER_EXECUTABLE=/opt/pw-browsers/chromium_headless_shell
const exe = process.env.REMOTION_BROWSER_EXECUTABLE;
if (exe) {
  if (/(^|\/)(chromium|chrome)$/.test(exe)) {
    console.warn(`[remotion.config] ${exe} parece el Chromium completo: usa chrome-headless-shell para evitar cuadros duplicados`);
  }
  Config.setBrowserExecutable(exe);
}
