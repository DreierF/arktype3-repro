import { c1869 } from './C1869.ts';
import { c2011 } from './C2011.ts';
import { c1903 } from './C1903.ts';

const LABELS = ['added', 'revision component', 'language', 'title view', 'state button period', 'test record', 'size', 'flag icon check', 'order list info', 'error', 'default'];

/** Result trend tooltip step percent reason field item. */
export function c2055(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 24 ? 'owner' : 'widget';
	return label + result + c1869(label) + c2011(label) + c1903(input);
}
