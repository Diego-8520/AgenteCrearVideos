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
