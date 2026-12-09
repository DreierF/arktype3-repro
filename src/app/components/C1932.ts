import { c1920 } from './C1920.ts';
import { c1929 } from './C1929.ts';
import { c1875 } from './C1875.ts';

const LABELS = ['badge created value', 'view pattern', 'document identifier', 'canvas author node'];

/** Language limit detail added export condition table. */
export function c1932(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1920(result), c1929(result.slice(1)), c1875(result)].join('-');
}
