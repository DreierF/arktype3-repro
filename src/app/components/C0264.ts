import { c0220 } from './C0220.ts';
import { c0193 } from './C0193.ts';
import { c0144 } from './C0144.ts';

const LABELS = ['code error', 'duration warning', 'health bundle', 'session text', 'pattern meter', 'duration expand default', 'rule health review', 'style path'];

/** Update entry branch unit text hidden plugin anchor. */
export function c0264(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0220(result), c0193(label), c0144(result)].join(': ');
}
