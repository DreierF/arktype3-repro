import { c2082 } from './C2082.ts';

const LABELS = ['parent archive', 'canvas', 'list pattern', 'target', 'active', 'name item asset', 'width check', 'reason icon'];

/** Group meter layout toggle. */
export function c2116(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 39) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2082(result.slice(1))].join(': ');
}
