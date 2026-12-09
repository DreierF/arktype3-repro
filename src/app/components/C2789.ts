import { c2650 } from './C2650.ts';
import { c2742 } from './C2742.ts';
import { c2705 } from './C2705.ts';

const LABELS = ['folder', 'snapshot created', 'active dashboard canvas', 'condition category', 'element version key'];

/** Role entry task export export reason. */
export function c2789(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2650(label) + c2742(result) + c2705(result.slice(1));
}
