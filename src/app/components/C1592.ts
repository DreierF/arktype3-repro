import { c1445 } from './C1445.ts';
import { c1483 } from './C1483.ts';

const LABELS = ['percent warning', 'row', 'table meter', 'uptake', 'format event limit'];

/** Uptake dialog role expand exterior unit. */
export function c1592(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 38) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1445(input), c1483(result)].join('/');
}
