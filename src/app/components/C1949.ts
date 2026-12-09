import { c1759 } from './C1759.ts';
import { c1837 } from './C1837.ts';
import { c1770 } from './C1770.ts';

const LABELS = ['user', 'list', 'import marker code', 'method empty depth'];

/** Level dialog rating order issue revision rating spark child. */
export function c1949(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1759(label) + c1837(result) + c1770(label);
}
