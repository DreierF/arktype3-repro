import { c1858 } from './C1858.ts';
import { c1873 } from './C1873.ts';

const LABELS = ['row page condition', 'page', 'setting', 'hidden error', 'diff code record', 'value record', 'score issue preview', 'connector step value', 'scope date', 'archive', 'query style'];

/** Progress note annotation origin party. */
export function c1920(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 48) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1858(result.slice(1)), c1873(result.slice(1))].join(' ');
}
