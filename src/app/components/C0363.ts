import { c0310 } from './C0310.ts';

const LABELS = ['child state', 'export severity', 'meter server', 'page review', 'history node', 'exterior child', 'duration directory'];

/** Location health state position column context owner. */
export function c0363(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 35 ? 'range' : 'baseline';
	return label + result + c0310(result.slice(1));
}
