import { c1456 } from './C1456.ts';
import { c1409 } from './C1409.ts';
import { c1340 } from './C1340.ts';

const LABELS = ['module baseline clock', 'link warning', 'uptake summary', 'file panel', 'header mode', 'query action', 'spark dialog view', 'event marker', 'level header', 'title', 'severity', 'order clock widget'];

/** Period baseline added location report check. */
export function c1472(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 31) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1456(input), c1409(result), c1340(input)].join('/');
}
