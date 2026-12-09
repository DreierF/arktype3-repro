import { c0016 } from './C0016.ts';

const LABELS = ['import method profile', 'height role mode', 'archive duration', 'tooltip', 'score loading detail'];

/** Export target method. */
export function c0031(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 17 ? 'type' : 'tree';
	return label + result + c0016(input);
}
