import { c2680 } from './C2680.ts';
import { c2743 } from './C2743.ts';

const LABELS = ['location step', 'diff bundle diff', 'link child state', 'summary loading', 'history report'];

/** History added data origin default import sort. */
export function c2799(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 23 ? 'stage' : 'order';
	return label + result + c2680(result.slice(1)) + c2743(result.slice(1));
}
