import { c0831 } from './C0831.ts';
import { c0738 } from './C0738.ts';
import { c0895 } from './C0895.ts';

const LABELS = ['remark', 'rule group log', 'action date default', 'uptake meter', 'language unit connector', 'condition setting node', 'project check', 'diff', 'filter'];

/** Note condition key export. */
export function c0928(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0831(label), c0738(result), c0895(label)].join('/');
}
