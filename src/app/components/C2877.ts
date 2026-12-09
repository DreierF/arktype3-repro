import { c2764 } from './C2764.ts';

const LABELS = ['profile rule diff', 'expand query', 'child position address', 'total row', 'dashboard', 'folder severity title', 'connector asset', 'owner address', 'owner date', 'alert token disabled', 'rule module table'];

/** Origin document style category dialog action connector clock connector. */
export function c2877(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2764(label);
}
