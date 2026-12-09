import { c0000 } from './C0000.ts';

const LABELS = ['bundle review mode', 'expand plugin', 'duration server', 'role progress level'];

/** Hidden document query file condition. */
export function c0020(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 56) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0000(input)].join('-');
}
