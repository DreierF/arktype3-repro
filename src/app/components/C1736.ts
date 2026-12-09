import { c1567 } from './C1567.ts';
import { c1647 } from './C1647.ts';
import { c1693 } from './C1693.ts';

const LABELS = ['menu element alert', 'hidden group added', 'condition link figure', 'origin token'];

/** View document build scope info severity trend. */
export function c1736(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 35) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1567(result), c1647(result), c1693(input)].join(': ');
}
