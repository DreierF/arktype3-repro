import { c1924 } from './C1924.ts';
import { c2066 } from './C2066.ts';
import { c2011 } from './C2011.ts';

const LABELS = ['channel badge', 'width cover', 'depth panel meter', 'disabled', 'dialog section detail', 'node added total', 'position path', 'author', 'report'];

/** Owner rating reason. */
export function c2077(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1924(input) + c2066(result.slice(1)) + c2011(result.slice(1));
}
