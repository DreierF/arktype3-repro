import { c0450 } from './C0450.ts';

const LABELS = ['event target', 'label line level', 'icon review button', 'rating meter trend', 'import', 'clock', 'list title chart', 'album'];

/** Summary widget level period event caption description tree. */
export function c0532(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0450(result.slice(1))].join(' ');
}
