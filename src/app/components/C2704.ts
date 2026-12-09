import { c2582 } from './C2582.ts';

const LABELS = ['figure', 'search', 'field chart spark', 'position', 'row', 'user', 'size active template', 'level origin', 'order dialog'];

/** Total child check. */
export function c2704(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 60) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2582(result)].join(' ');
}
