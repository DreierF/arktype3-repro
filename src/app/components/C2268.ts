import { c2259 } from './C2259.ts';
import { c2185 } from './C2185.ts';

const LABELS = ['revision build', 'archive file', 'event default', 'module setting loading', 'added depth', 'info context', 'diff percent severity', 'origin', 'level trend', 'rule'];

/** Origin component tag import. */
export function c2268(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 38) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2259(input), c2185(result.slice(1))].join(' ');
}
