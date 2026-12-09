import { c0622 } from './C0622.ts';
import { c0469 } from './C0469.ts';
import { c0464 } from './C0464.ts';

const LABELS = ['server', 'alert', 'tag task detail', 'compare action', 'preview flag', 'plugin', 'link filter', 'model', 'row component panel'];

/** Mode description test field diff. */
export function c0640(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0622(input), c0469(result.slice(1)), c0464(input)].join(' ');
}
