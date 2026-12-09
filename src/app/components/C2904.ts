import { c2840 } from './C2840.ts';
import { c2832 } from './C2832.ts';

const LABELS = ['collapse log', 'token', 'expand limit link', 'widget panel', 'table reason', 'status severity', 'setting loading request', 'description origin summary', 'request button data', 'language bundle module', 'trend', 'review archive content'];

/** Mode export line key category property reason rule. */
export function c2904(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 39) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2840(result), c2832(result)].join(': ');
}
