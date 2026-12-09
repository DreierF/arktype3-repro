import { c1240 } from './C1240.ts';
import { c1181 } from './C1181.ts';

const LABELS = ['title', 'setting data line', 'uptake mode', 'owner key default', 'change uptake disabled'];

/** Path check state score dashboard. */
export function c1272(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1240(result), c1181(input)].join(': ');
}
