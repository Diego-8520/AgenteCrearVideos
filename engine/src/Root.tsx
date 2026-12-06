import React from "react";
import { Composition, type CalculateMetadataFunction } from "remotion";
import { Video, type VideoProps } from "./Video";
import { StoryboardSchema } from "./storyboard";
import { formats } from "./kit/tokens";
import { sampleStoryboard } from "./sample";

/**
 * Composición única "Video": dimensiones y duración salen del storyboard
 * (meta.format, meta.fps, meta.durationSeconds). "Short" y "Largo" son
 * atajos con storyboard de muestra para revisar el motor en el Studio.
 */
const calc: CalculateMetadataFunction<VideoProps> = ({ props }) => {
  const sb = StoryboardSchema.parse(props.storyboard);
  const f = formats[sb.meta.format];
  return {
    width: f.width,
    height: f.height,
    fps: sb.meta.fps,
    durationInFrames: Math.max(1, Math.ceil(sb.meta.durationSeconds * sb.meta.fps)),
  };
};

export const Root: React.FC = () => (
  <>
    <Composition id="Video" component={Video} defaultProps={{ storyboard: sampleStoryboard("vertical") }} calculateMetadata={calc} width={1080} height={1920} fps={30} durationInFrames={300} />
    <Composition id="Short" component={Video} defaultProps={{ storyboard: sampleStoryboard("vertical", "dusk") }} calculateMetadata={calc} width={1080} height={1920} fps={30} durationInFrames={300} />
    <Composition id="Largo" component={Video} defaultProps={{ storyboard: sampleStoryboard("landscape", "storybook") }} calculateMetadata={calc} width={1920} height={1080} fps={30} durationInFrames={300} />
  </>
);
