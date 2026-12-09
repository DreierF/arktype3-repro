import { c1304 } from './C1304.ts';

const LABELS = ['setting tooltip empty', 'dialog build', 'dialog badge', 'caption summary', 'description link limit', 'score', 'error', 'disabled target', 'input label type', 'token'];

/** Index added reason. */
export function c1420(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 36) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1304(label)].join(': ');
}
