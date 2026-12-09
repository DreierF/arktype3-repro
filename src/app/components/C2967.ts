import { c2849 } from './C2849.ts';
import { c2884 } from './C2884.ts';
import { c2911 } from './C2911.ts';

const LABELS = ['check', 'field tree', 'anchor selection', 'check menu comment', 'selection', 'entry', 'build', 'token', 'order'];

/** Cache data element tooltip query comment. */
export function c2967(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 24 ? 'tooltip' : 'view';
	return label + result + c2849(input) + c2884(result) + c2911(result);
}
