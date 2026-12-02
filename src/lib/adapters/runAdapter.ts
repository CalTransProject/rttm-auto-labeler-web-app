import type { FrameData, FrameMeta, Instance } from '@/lib/types';

export interface RunAdapter {
	openRunFolder(): Promise<void>;
	listFrames(): Promise<FrameMeta[]>;
	loadFrame(frameId: string): Promise<FrameData>;
	loadVideoFrameUrl(frameId: string): Promise<string | null>;

	applyObjectToAllFrames?(box: Instance['box'], currentFrame: FrameData): Promise<number>;

	saveReviewedFrame(frame: FrameData): Promise<void>;
	exportLabelsTxt(): Promise<{ outDir: string; numFrames: number; numBoxes: number }>;
}
