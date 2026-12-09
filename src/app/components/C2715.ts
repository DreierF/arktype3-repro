import { c2662 } from './C2662.ts';
import { c2620 } from './C2620.ts';

const LABELS = ['review context', 'canvas', 'cover dialog update', 'property', 'export', 'cover dashboard flag'];

/** Baseline parent list alert index depth. */
export function c2715(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 16 ? 'code' : 'test';
	return label + result + c2662(label) + c2620(input);
}
