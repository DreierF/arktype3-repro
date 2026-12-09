import { c0100 } from './C0100.ts';
import { c0152 } from './C0152.ts';
import { c0138 } from './C0138.ts';

const LABELS = ['type', 'release', 'source language', 'condition data dialog', 'version user', 'active check', 'duration', 'owner', 'layout rating area', 'child', 'diff', 'event style'];

/** Panel title text period search step. */
export function c0197(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0100(result.slice(1)) + c0152(result.slice(1)) + c0138(result);
}
