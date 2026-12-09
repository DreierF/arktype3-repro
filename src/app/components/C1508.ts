import { c1414 } from './C1414.ts';
import { c1419 } from './C1419.ts';

const LABELS = ['address period', 'snapshot period mode', 'depth category', 'level warning', 'model', 'archive', 'session icon column', 'code'];

/** Context warning tooltip. */
export function c1508(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 68) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1414(input), c1419(result)].join(' ');
}
