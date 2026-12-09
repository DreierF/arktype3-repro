import { c2385 } from './C2385.ts';

const LABELS = ['baseline line warning', 'group line style', 'release total snapshot', 'role', 'preview title stage', 'spark selection data', 'token figure', 'account', 'exterior collapse', 'document alert', 'expand'];

/** Mode component input scope channel text caption. */
export function c2469(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2385(label);
}
