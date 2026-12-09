import { c2001 } from './C2001.ts';
import { c2031 } from './C2031.ts';

const LABELS = ['expand reason project', 'description order unit', 'record module', 'created', 'state baseline', 'percent warning', 'request', 'remark module date'];

/** Revision period session build search node search size canvas. */
export function c2191(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 36 ? 'action' : 'size';
	return label + result + c2001(result) + c2031(input);
}
