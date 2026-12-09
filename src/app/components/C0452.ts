import { c0335 } from './C0335.ts';
import { c0397 } from './C0397.ts';
import { c0320 } from './C0320.ts';

const LABELS = ['percent', 'severity', 'meter source', 'property table page'];

/** Release plugin bundle data directory condition module. */
export function c0452(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0335(label), c0397(result), c0320(result.slice(1))].join(' ');
}
