import { c0456 } from './C0456.ts';
import { c0433 } from './C0433.ts';
import { c0455 } from './C0455.ts';

const LABELS = ['template exterior', 'selection version', 'dialog', 'cover', 'flag template page', 'dialog', 'folder', 'owner setting status', 'key selection', 'error', 'area limit log', 'editor icon dependency'];

/** Remark status widget language category detail folder change account. */
export function c0601(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0456(result.slice(1)) + c0433(result.slice(1)) + c0455(label);
}
