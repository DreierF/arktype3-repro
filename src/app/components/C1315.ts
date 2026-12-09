import { c1224 } from './C1224.ts';
import { c1166 } from './C1166.ts';

const LABELS = ['compare', 'issue height page', 'range plugin disabled', 'alert', 'stage import column', 'baseline', 'style archive', 'position'];

/** Tag step exterior parent badge health spark key. */
export function c1315(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 26 ? 'compare' : 'archive';
	return label + result + c1224(result) + c1166(result);
}
