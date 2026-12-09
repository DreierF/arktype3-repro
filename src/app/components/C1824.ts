import { c1696 } from './C1696.ts';
import { c1647 } from './C1647.ts';

const LABELS = ['action', 'info location', 'author option update', 'empty', 'method hidden unit', 'mode label', 'data', 'dependency item', 'pattern file caption'];

/** Progress token filter info. */
export function c1824(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 37) {
			result = result.slice(0, 20) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1696(result.slice(1)), c1647(result)].join(' ');
}
