import { c2260 } from './C2260.ts';
import { c2225 } from './C2225.ts';

const LABELS = ['identifier limit', 'level', 'clock warning search', 'model', 'panel duration', 'node stage'];

/** Session badge format message bundle author source expand. */
export function c2279(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 11 ? 'unit' : 'empty';
	return label + result + c2260(label) + c2225(input);
}
