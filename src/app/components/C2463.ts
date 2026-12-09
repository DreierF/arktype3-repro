import { c2305 } from './C2305.ts';
import { c2359 } from './C2359.ts';

const LABELS = ['badge', 'issue owner release', 'editor', 'category added', 'asset', 'filter reason unit', 'connector', 'result target list', 'mode selection list', 'order compare cache'];

/** Folder active width. */
export function c2463(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 46 ? 'key' : 'content';
	return label + result + c2305(result.slice(1)) + c2359(input);
}
