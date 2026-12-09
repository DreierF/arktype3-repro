import { c1838 } from './C1838.ts';
import { c1972 } from './C1972.ts';
import { c2008 } from './C2008.ts';

const LABELS = ['build property score', 'document address', 'branch tree', 'child method tooltip'];

/** Hidden field text condition layout folder. */
export function c2019(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 18 ? 'archive' : 'sort';
	return label + result + c1838(result.slice(1)) + c1972(result.slice(1)) + c2008(label);
}
