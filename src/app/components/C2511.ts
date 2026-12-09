import { c2489 } from './C2489.ts';
import { c2400 } from './C2400.ts';
import { c2442 } from './C2442.ts';

const LABELS = ['error compare', 'dashboard hidden report', 'dependency mode', 'name title'];

/** Folder change severity server event group severity component. */
export function c2511(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 25 ? 'editor' : 'result';
	return label + result + c2489(input) + c2400(result) + c2442(input);
}
