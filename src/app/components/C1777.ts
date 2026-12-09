import { c1768 } from './C1768.ts';
import { c1773 } from './C1773.ts';
import { c1606 } from './C1606.ts';

const LABELS = ['author archive change', 'section time', 'node', 'view', 'position album query', 'limit account address', 'diff', 'collapse unit', 'link'];

/** Profile filter default key issue index. */
export function c1777(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1768(result) + c1773(input) + c1606(label);
}
