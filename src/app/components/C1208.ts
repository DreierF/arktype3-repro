import { c1110 } from './C1110.ts';
import { c1019 } from './C1019.ts';

const LABELS = ['snapshot', 'created', 'rule token title', 'order area', 'record token list'];

/** Module dialog search section collapse sort template directory. */
export function c1208(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 51) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1110(label), c1019(label)].join(': ');
}
