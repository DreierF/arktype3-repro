import { c2815 } from './C2815.ts';

const LABELS = ['hidden state', 'loading album folder', 'source', 'depth', 'component step', 'cache name', 'document', 'content menu entry', 'widget'];

/** Disabled pattern revision data depth baseline path index annotation. */
export function c2976(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2815(result.slice(1))].join(': ');
}
