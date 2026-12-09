import { c0206 } from './C0206.ts';

const LABELS = ['expand selection stage', 'history area', 'session', 'release', 'panel search link', 'server tree', 'warning loading', 'input record history', 'child issue'];

/** Option target page. */
export function c0245(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0206(label);
}
