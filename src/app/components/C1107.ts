import { c0946 } from './C0946.ts';
import { c1092 } from './C1092.ts';
import { c1064 } from './C1064.ts';

const LABELS = ['update', 'table review', 'editor review editor', 'parent', 'import', 'stage', 'line', 'toggle revision warning', 'score key address', 'baseline link rating'];

/** Summary limit owner component error pattern created. */
export function c1107(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'plugin' : 'spark';
	return label + result + c0946(input) + c1092(input) + c1064(label);
}
