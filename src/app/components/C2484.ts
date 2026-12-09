import { c2387 } from './C2387.ts';
import { c2363 } from './C2363.ts';
import { c2396 } from './C2396.ts';

const LABELS = ['style', 'project index', 'filter comment', 'stage', 'total', 'report annotation', 'module profile', 'name disabled'];

/** Task period node state order. */
export function c2484(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2387(label), c2363(result.slice(1)), c2396(label)].join(': ');
}
