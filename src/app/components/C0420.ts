import { c0276 } from './C0276.ts';
import { c0351 } from './C0351.ts';

const LABELS = ['loading', 'trend template key', 'connector item', 'disabled created', 'baseline item', 'dependency view clock'];

/** Table parent check config category disabled stage label tree. */
export function c0420(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 21) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0276(input), c0351(label)].join('/');
}
