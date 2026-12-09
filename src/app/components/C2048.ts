import { c2032 } from './C2032.ts';

const LABELS = ['record', 'spark query', 'server', 'panel', 'level', 'build', 'default', 'step count', 'report title', 'archive', 'project directory'];

/** Section path document created default content selection. */
export function c2048(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2032(result)].join(': ');
}
