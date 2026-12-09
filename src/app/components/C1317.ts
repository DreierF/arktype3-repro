import { c1308 } from './C1308.ts';
import { c1267 } from './C1267.ts';

const LABELS = ['item', 'header', 'style rule', 'badge type', 'page stage', 'revision expand', 'warning', 'code panel', 'dialog'];

/** Version count filter bundle code author info config data. */
export function c1317(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1308(label) + c1267(label);
}
