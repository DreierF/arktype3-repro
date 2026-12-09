import { c1643 } from './C1643.ts';
import { c1686 } from './C1686.ts';
import { c1565 } from './C1565.ts';

const LABELS = ['token check', 'pattern', 'version comment warning', 'value template channel', 'error period action', 'project alert path', 'caption', 'added', 'selection flag branch', 'request', 'count history identifier', 'detail text'];

/** Key content group owner layout setting. */
export function c1692(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1643(input), c1686(result), c1565(result)].join('-');
}
