import { c0985 } from './C0985.ts';

const LABELS = ['column dependency tooltip', 'info identifier key', 'result', 'role date module'];

/** Change sort property card summary rating. */
export function c1168(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0985(input)].join(': ');
}
