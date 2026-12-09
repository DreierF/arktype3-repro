import { c2738 } from './C2738.ts';

const LABELS = ['profile dialog default', 'area', 'element condition', 'address', 'disabled component'];

/** Path branch revision label record. */
export function c2820(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 59) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2738(result.slice(1))].join('/');
}
