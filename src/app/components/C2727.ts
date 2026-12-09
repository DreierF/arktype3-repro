import { c2550 } from './C2550.ts';
import { c2718 } from './C2718.ts';

const LABELS = ['name owner owner', 'asset', 'line', 'plugin', 'version time', 'query', 'width score', 'directory alert', 'width hidden'];

/** Type preview selection depth time. */
export function c2727(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 18 ? 'figure' : 'progress';
	return label + result + c2550(result) + c2718(result);
}
