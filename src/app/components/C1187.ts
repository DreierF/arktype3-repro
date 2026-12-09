import { c1073 } from './C1073.ts';

const LABELS = ['severity', 'connector account', 'revision size', 'filter remark test', 'setting thread depth', 'position scope', 'node dialog limit', 'dependency', 'size parent created', 'warning field server'];

/** Icon rating duration entry. */
export function c1187(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'count' : 'level';
	return label + result + c1073(result.slice(1));
}
