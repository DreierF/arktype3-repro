import { c1528 } from './C1528.ts';

const LABELS = ['target severity table', 'layout', 'data section token', 'snapshot time history', 'source unit', 'width'];

/** Review dashboard party code. */
export function c1684(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 43) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1528(label)].join('/');
}
