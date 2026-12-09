import { c2696 } from './C2696.ts';

const LABELS = ['panel limit mode', 'position', 'total content index', 'collapse name', 'width column note', 'parent', 'node address', 'issue path update', 'message', 'flag position field'];

/** File identifier token setting snapshot release. */
export function c2772(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 31) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2696(label)].join('-');
}
