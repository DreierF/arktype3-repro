import { c0000 } from './C0000.ts';
import { c0042 } from './C0042.ts';

const LABELS = ['progress', 'section plugin', 'figure time', 'author menu', 'import group', 'collapse release'];

/** Asset alert tooltip compare. */
export function c0087(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 27 ? 'info' : 'range';
	return label + result + c0000(result.slice(1)) + c0042(result.slice(1));
}
