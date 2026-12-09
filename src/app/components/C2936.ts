import { c2771 } from './C2771.ts';

const LABELS = ['tooltip', 'unit', 'import value time', 'badge token icon', 'group dependency album', 'figure style', 'step', 'source owner', 'size disabled', 'cover code'];

/** Total text plugin identifier line context setting. */
export function c2936(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 7) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2771(result)].join('/');
}
