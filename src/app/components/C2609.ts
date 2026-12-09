import { c2586 } from './C2586.ts';
import { c2431 } from './C2431.ts';

const LABELS = ['header', 'dashboard disabled editor', 'entry parent', 'profile party', 'unit project', 'baseline error record', 'group depth', 'empty compare preview', 'depth update', 'identifier user', 'alert channel remark', 'section'];

/** Baseline disabled range order type dependency total. */
export function c2609(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2586(label) + c2431(result.slice(1));
}
