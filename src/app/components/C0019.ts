import { c0000 } from './C0000.ts';

const LABELS = ['dashboard', 'panel module', 'height field', 'result branch', 'position position', 'summary limit selection', 'key', 'health config', 'tooltip index tooltip', 'button link tag', 'line', 'exterior request file'];

/** Figure detail content alert. */
export function c0019(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 40 ? 'key' : 'document';
	return label + result + c0000(result.slice(1));
}
