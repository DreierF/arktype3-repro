import { c2655 } from './C2655.ts';
import { c2707 } from './C2707.ts';

const LABELS = ['editor editor position', 'module entry', 'total token limit', 'data content figure', 'clock', 'tooltip', 'connector', 'height loading', 'row query menu', 'score issue figure', 'health bundle'];

/** Percent location origin icon. */
export function c2731(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 15 ? 'progress' : 'page';
	return label + result + c2655(result.slice(1)) + c2707(label);
}
