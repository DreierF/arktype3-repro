import { c2306 } from './C2306.ts';
import { c2353 } from './C2353.ts';
import { c2237 } from './C2237.ts';

const LABELS = ['document', 'asset hidden', 'annotation method', 'search', 'link icon'];

/** Type compare issue property child folder. */
export function c2363(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 48 ? 'loading' : 'empty';
	return label + result + c2306(result.slice(1)) + c2353(result) + c2237(label);
}
