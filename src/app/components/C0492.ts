import { c0314 } from './C0314.ts';

const LABELS = ['parent session', 'origin chart token', 'widget build cache', 'cache remark', 'remark collapse', 'preview', 'depth', 'change text layout', 'duration setting', 'chart'];

/** Record entry connector thread pattern cover. */
export function c0492(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 74) {
			result = result.slice(0, 8) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0314(result.slice(1))].join('/');
}
