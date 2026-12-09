import { c0773 } from './C0773.ts';

const LABELS = ['release name author', 'entry test', 'section unit export', 'build', 'disabled query count', 'limit', 'token view', 'collapse disabled', 'branch', 'score plugin test'];

/** Position preview session empty description info index build sort. */
export function c0968(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0773(input)].join('/');
}
