import { c0303 } from './C0303.ts';
import { c0299 } from './C0299.ts';

const LABELS = ['document sort link', 'code total', 'height style', 'alert comment'];

/** Target connector health sort cache view version group step. */
export function c0324(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0303(label), c0299(label)].join(' ');
}
