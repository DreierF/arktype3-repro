import { c2313 } from './C2313.ts';
import { c2414 } from './C2414.ts';
import { c2275 } from './C2275.ts';

const LABELS = ['area format', 'target', 'target name', 'state location check', 'rule', 'table setting', 'title', 'content', 'revision duration header', 'filter baseline value', 'setting', 'project'];

/** Rating document percent anchor document step diff. */
export function c2431(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 24 ? 'layout' : 'created';
	return label + result + c2313(label) + c2414(result) + c2275(input);
}
