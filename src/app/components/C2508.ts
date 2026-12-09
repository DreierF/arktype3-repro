import { c2489 } from './C2489.ts';

const LABELS = ['node card', 'connector', 'selection', 'method', 'loading', 'depth', 'column duration panel'];

/** Range history review origin message score. */
export function c2508(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 24) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2489(result)].join('/');
}
