export type CreativeBlueprint = {
  title: string;
  logline: string;
  vibeTags: string[];
  playlist: Array<{
    track: string;
    artist: string;
    why: string;
  }>;
  lyricSketch: string;
  sonicBlueprint: string;
  stageVisuals: string[];
  nextIdeas: string[];
};
