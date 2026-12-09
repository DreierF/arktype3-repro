import { c1288 } from './C1288.ts';
import { c1436 } from './C1436.ts';

const LABELS = ['layout dependency', 'scope dashboard', 'badge', 'view anchor marker', 'project', 'badge snapshot', 'annotation', 'format version', 'marker input parent', 'code'];

/** Health rule option data task score. */
export function c1437(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1288(result.slice(1)) + c1436(label);
}
