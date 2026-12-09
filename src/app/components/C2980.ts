import { c2930 } from './C2930.ts';

const LABELS = ['loading', 'message format', 'connector property child', 'remark', 'summary line', 'entry title score', 'task key source'];

/** Card entry revision. */
export function c2980(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 21) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2930(result)].join(': ');
}
