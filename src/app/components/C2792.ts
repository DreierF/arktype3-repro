import { c2731 } from './C2731.ts';
import { c2768 } from './C2768.ts';

const LABELS = ['connector identifier key', 'flag button', 'line step', 'format version', 'step owner', 'button table'];

/** Identifier link message node value. */
export function c2792(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 80) {
			result = result.slice(0, 22) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2731(result.slice(1)), c2768(label)].join('/');
}
