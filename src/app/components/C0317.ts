import { c0257 } from './C0257.ts';
import { c0299 } from './C0299.ts';
import { c0213 } from './C0213.ts';

const LABELS = ['snapshot check', 'server', 'tooltip', 'address selection'];

/** Size path section target record. */
export function c0317(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0257(label) + c0299(label) + c0213(label);
}
