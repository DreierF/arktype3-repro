import { c1482 } from './C1482.ts';

const LABELS = ['description channel', 'default', 'size', 'empty', 'health loading', 'user', 'origin model directory', 'target', 'source'];

/** Score selection directory figure panel. */
export function c1580(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 74) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1482(label)].join('/');
}
