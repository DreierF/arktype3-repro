import { c1283 } from './C1283.ts';

const LABELS = ['time', 'test', 'update scope', 'setting flag', 'config empty expand', 'annotation', 'annotation loading record', 'issue period', 'duration event check', 'section panel data', 'clock'];

/** Duration title archive title build uptake rating value. */
export function c1324(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 46) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1283(input)].join(' ');
}
