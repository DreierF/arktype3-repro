import { c0394 } from './C0394.ts';
import { c0371 } from './C0371.ts';
import { c0365 } from './C0365.ts';

const LABELS = ['index', 'field source', 'comment dashboard version', 'query button limit', 'method language', 'title canvas', 'mode reason table', 'type', 'collapse mode', 'type detail', 'flag method', 'rule'];

/** View empty request element account position option annotation property. */
export function c0408(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 45) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0394(input), c0371(label), c0365(result)].join(' ');
}
