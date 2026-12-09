import { c2260 } from './C2260.ts';
import { c2392 } from './C2392.ts';

const LABELS = ['source header', 'session', 'layout', 'empty'];

/** Parent import import order target area report figure mode. */
export function c2456(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 38) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2260(result.slice(1)), c2392(label)].join('/');
}
