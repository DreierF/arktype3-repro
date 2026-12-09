import { c1895 } from './C1895.ts';
import { c2029 } from './C2029.ts';

const LABELS = ['time', 'menu party', 'section request spark', 'snapshot version', 'test index identifier', 'component config log', 'location', 'export record', 'sort', 'tree page parent', 'limit editor', 'path identifier info'];

/** Health name list sort. */
export function c2043(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 38 ? 'note' : 'caption';
	return label + result + c1895(result) + c2029(result);
}
