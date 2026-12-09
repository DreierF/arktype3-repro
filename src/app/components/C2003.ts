import { c1910 } from './C1910.ts';
import { c1970 } from './C1970.ts';

const LABELS = ['input content log', 'total document', 'model owner line', 'style rating', 'position dependency status', 'test duration table', 'plugin', 'summary element', 'directory duration', 'level address party'];

/** File code author. */
export function c2003(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 22 ? 'location' : 'cover';
	return label + result + c1910(input) + c1970(label);
}
