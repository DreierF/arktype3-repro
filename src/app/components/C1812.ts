import { c1627 } from './C1627.ts';

const LABELS = ['tooltip', 'content', 'component collapse', 'status request'];

/** Event source element. */
export function c1812(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 36) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1627(label)].join('-');
}
