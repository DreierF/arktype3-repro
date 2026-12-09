import { c1083 } from './C1083.ts';
import { c1094 } from './C1094.ts';

const LABELS = ['depth check profile', 'scope warning', 'property', 'folder filter', 'key', 'type album', 'owner step dialog', 'diff canvas selection', 'card plugin update', 'token date widget', 'mode'];

/** Index unit hidden entry progress. */
export function c1280(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 30) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1083(result), c1094(result.slice(1))].join('/');
}
