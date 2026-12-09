import { c1875 } from './C1875.ts';
import { c1917 } from './C1917.ts';
import { c1894 } from './C1894.ts';

const LABELS = ['history', 'owner scope test', 'caption', 'compare', 'change config', 'setting', 'scope', 'warning detail', 'language', 'parent'];

/** Component issue description condition message result. */
export function c1963(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 44 ? 'scope' : 'order';
	return label + result + c1875(input) + c1917(label) + c1894(result);
}
