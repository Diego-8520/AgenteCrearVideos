import type { Storyboard } from "./storyboard";

/** Storyboard de muestra para el Studio (sin voz): recorre todas las plantillas. */
export const sampleStoryboard = (format: "vertical" | "landscape" = "vertical", style = "flat-ink"): Storyboard =>
  ({
    meta: { title: "Demo del motor", slug: "demo", format, fps: 30, style, durationSeconds: 40, platform: "multi" },
    audio: {},
    captions: { style: "karaoke" },
    progressBar: true,
    watermark: true,
    scenes: [
      { id: "s1", start: 0, end: 3, template: "hook", props: { text: "Tu web *pierde* clientes mientras duermes", icon: "moon" }, transitionIn: "cut" },
      {
        id: "s2", start: 3, end: 7, template: "character", set: { kind: "office" }, transitionIn: "fade",
        characters: [
          { id: "a", x: 0.32, accessory: "glasses", poses: [{ at: 0, pose: "type", face: "worried", facing: "right" }, { at: 2, pose: "facepalm", face: "sad", facing: "front" }], say: { text: "¿Por qué nadie me escribe?", at: 0.4, until: 3.5 } },
          { id: "b", x: 0.72, accessory: "cap", poses: [{ at: 0, pose: "walk", face: "happy", facing: "left", toX: 0.6 }, { at: 1.5, pose: "point", face: "smirk", facing: "left" }] },
        ],
        camera: { move: "push", amount: 0.08, punches: [2] },
      },
      { id: "s3", start: 7, end: 12, template: "diagram", props: { title: "Cómo llega un *cliente*", nodes: [{ id: "g", label: "Google", icon: "search" }, { id: "w", label: "Tu web", icon: "globe" }, { id: "f", label: "Formulario", icon: "mail" }, { id: "c", label: "Cliente", icon: "user-check" }] }, transitionIn: "slide" },
      { id: "s4", start: 12, end: 16, template: "versus", props: { left: { title: "Sin web", icon: "x-circle", items: ["Solo boca a boca"] }, right: { title: "Con web", icon: "check-circle", items: ["Clientes 24/7"] }, winner: "right" }, transitionIn: "whip" },
      { id: "s5", start: 16, end: 20, template: "stat", props: { value: 76, suffix: "%", label: "busca en *Google* antes de comprar", icon: "smartphone", source: "dato de ejemplo" }, transitionIn: "zoom" },
      { id: "s6", start: 20, end: 25, template: "list", props: { title: "3 cosas que *sí* venden", items: ["Carga en 2 segundos", "Botón de WhatsApp visible", "Reseñas reales"] }, transitionIn: "wipe" },
      { id: "s7", start: 25, end: 28, template: "icon", props: { icon: "rocket", label: "Lanza en *una semana*", sub: "sin plantillas genéricas" }, transitionIn: "fade" },
      { id: "s8", start: 28, end: 31, template: "chart", props: { title: "Consultas al mes", bars: [{ label: "Antes", value: 4 }, { label: "Después", value: 27 }] }, transitionIn: "cut" },
      { id: "s9", start: 31, end: 34, template: "kinetic", props: { lines: ["No necesitas", "*más* seguidores.", "Necesitas una web", "que *convierta*."] }, transitionIn: "cut" },
      { id: "s10", start: 34, end: 37, template: "title-card", props: { index: "Capítulo 02", title: "El *formulario*" }, transitionIn: "curtain" },
      { id: "s11", start: 37, end: 40, template: "cta", props: { text: "¿Construimos *algo*?", endscreen: format === "landscape" }, transitionIn: "fade" },
    ],
  }) as unknown as Storyboard;
