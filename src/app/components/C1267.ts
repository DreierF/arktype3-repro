import { c1094 } from './C1094.ts';

const LABELS = ['branch note task', 'directory', 'count editor flag', 'section range score', 'comment', 'section'];

/** Dialog view scope hidden. */
export function c1267(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 20 ? 'panel' : 'condition';
	return label + result + c1094(result.slice(1));
}
