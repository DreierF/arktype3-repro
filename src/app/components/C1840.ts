import { c1709 } from './C1709.ts';

const LABELS = ['module', 'address', 'profile', 'marker', 'log icon page', 'review language', 'search', 'reason asset', 'collapse spark cover', 'project session', 'status', 'widget'];

/** Setting added session. */
export function c1840(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1709(input)].join('-');
}
