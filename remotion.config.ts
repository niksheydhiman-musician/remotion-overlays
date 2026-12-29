import { Config } from '@remotion/cli/config';

// Default to PNG frames so alpha transparency is preserved cleanly for .webm overlays.
Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
