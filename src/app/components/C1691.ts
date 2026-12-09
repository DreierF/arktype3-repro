import { c1656 } from './C1656.ts';

const LABELS = ['review cache', 'build rating', 'thread', 'model owner', 'added', 'table model bundle', 'parent severity language', 'format config', 'editor field reason', 'setting check', 'annotation profile'];

/** Key badge request scope. */
export function c1691(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 33 ? 'origin' : 'area';
	return label + result + c1656(label);
}
