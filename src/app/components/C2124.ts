import { c2030 } from './C2030.ts';

const LABELS = ['entry address', 'snapshot record tooltip', 'location', 'detail plugin', 'loading preview value', 'uptake', 'count language', 'annotation', 'range', 'token', 'figure health severity'];

/** Party period server alert revision exterior search review task. */
export function c2124(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2030(result.slice(1))].join('/');
}
