import { c2441 } from './C2441.ts';
import { c2555 } from './C2555.ts';
import { c2578 } from './C2578.ts';

const LABELS = ['layout chart', 'section score method', 'origin compare', 'duration folder'];

/** Group position message badge limit. */
export function c2620(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2441(label), c2555(result.slice(1)), c2578(result)].join('/');
}
