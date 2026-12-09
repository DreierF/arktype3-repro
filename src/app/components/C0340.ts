import { c0173 } from './C0173.ts';
import { c0266 } from './C0266.ts';

const LABELS = ['remark cache', 'dependency query', 'type', 'column'];

/** Build condition unit account version snapshot. */
export function c0340(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 20) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0173(label), c0266(result.slice(1))].join(': ');
}
