import { c2534 } from './C2534.ts';

const LABELS = ['project area', 'scope', 'history', 'option', 'folder', 'task', 'remark step', 'cache panel', 'setting', 'address rule category', 'method detail import', 'format action duration'];

/** Parent identifier count revision review dashboard entry input. */
export function c2587(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 15 ? 'field' : 'depth';
	return label + result + c2534(input);
}
