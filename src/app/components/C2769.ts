import { c2634 } from './C2634.ts';

const LABELS = ['setting', 'field', 'action', 'row module', 'height', 'dashboard author', 'server unit task', 'clock disabled label', 'owner content method', 'caption rating compare'];

/** Column mode remark. */
export function c2769(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2634(result);
}
