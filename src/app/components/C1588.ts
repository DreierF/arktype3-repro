import { c1476 } from './C1476.ts';
import { c1519 } from './C1519.ts';

const LABELS = ['scope history', 'health reason', 'duration', 'error model depth', 'asset folder', 'type button detail', 'status', 'health path'];

/** Dashboard warning exterior mode severity empty context item. */
export function c1588(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 23) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1476(label), c1519(input)].join('/');
}
