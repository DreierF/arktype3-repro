import { c1942 } from './C1942.ts';
import { c1958 } from './C1958.ts';

const LABELS = ['caption score', 'section event', 'created document', 'editor album server', 'compare', 'range editor'];

/** Total account marker column default summary. */
export function c2035(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 46 ? 'owner' : 'filter';
	return label + result + c1942(result.slice(1)) + c1958(label);
}
