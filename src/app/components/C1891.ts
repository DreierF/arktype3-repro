import { c1832 } from './C1832.ts';

const LABELS = ['import', 'folder', 'header', 'record', 'language dialog', 'figure test', 'bundle', 'button', 'address pattern log', 'issue list'];

/** Query table origin input filter. */
export function c1891(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 26 ? 'property' : 'address';
	return label + result + c1832(result);
}
