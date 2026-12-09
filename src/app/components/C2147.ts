import { c2011 } from './C2011.ts';
import { c2010 } from './C2010.ts';
import { c1998 } from './C1998.ts';

const LABELS = ['path exterior annotation', 'active content mode', 'item party row', 'panel', 'test', 'album location', 'count toggle', 'text', 'language', 'annotation limit period'];

/** Profile channel annotation card exterior disabled. */
export function c2147(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 47 ? 'table' : 'issue';
	return label + result + c2011(input) + c2010(result.slice(1)) + c1998(result);
}
