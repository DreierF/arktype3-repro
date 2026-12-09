import { c2186 } from './C2186.ts';
import { c2215 } from './C2215.ts';
import { c2193 } from './C2193.ts';

const LABELS = ['log', 'event thread', 'node level log', 'uptake', 'action time stage'];

/** Limit header identifier style asset origin date check history. */
export function c2380(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 79) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2186(input), c2215(input), c2193(label)].join(': ');
}
