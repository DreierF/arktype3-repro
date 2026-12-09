import { c0000 } from './C0000.ts';

const LABELS = ['created view export', 'dashboard', 'view', 'chart rating', 'content state', 'component spark', 'level module index', 'collapse', 'build owner', 'address range', 'channel', 'check data channel'];

/** Alert position tree unit node count path data. */
export function c0041(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(input);
}
