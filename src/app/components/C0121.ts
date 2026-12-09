import { c0003 } from './C0003.ts';

const LABELS = ['percent user status', 'total', 'size directory', 'unit history selection', 'panel exterior header', 'added', 'empty', 'description', 'canvas export label', 'profile record query'];

/** Mode module channel profile. */
export function c0121(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0003(result);
}
