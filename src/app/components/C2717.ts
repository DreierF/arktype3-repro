import { c2545 } from './C2545.ts';

const LABELS = ['meter', 'disabled sort', 'server count cache', 'expand', 'added exterior token', 'role', 'status page', 'address', 'time compare empty', 'card branch', 'target meter file'];

/** Compare property tooltip review view. */
export function c2717(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2545(input);
}
