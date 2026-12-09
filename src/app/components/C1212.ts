import { c1167 } from './C1167.ts';

const LABELS = ['label', 'duration version', 'width button album', 'loading tooltip', 'list check', 'widget method', 'snapshot'];

/** Child button channel document meter level sort dashboard. */
export function c1212(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1167(input)].join('/');
}
