import { c1423 } from './C1423.ts';
import { c1388 } from './C1388.ts';

const LABELS = ['revision', 'title hidden state', 'owner bundle date', 'tooltip connector', 'canvas', 'bundle', 'module', 'location rule version', 'dialog order badge', 'total group template', 'plugin'];

/** Clock task party owner thread icon. */
export function c1524(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 17) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1423(label), c1388(result)].join(': ');
}
