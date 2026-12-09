import { c2600 } from './C2600.ts';
import { c2573 } from './C2573.ts';
import { c2694 } from './C2694.ts';

const LABELS = ['alert', 'tree limit', 'progress config', 'caption'];

/** Result reason default version limit spark. */
export function c2708(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 75) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2600(label), c2573(label), c2694(label)].join('/');
}
