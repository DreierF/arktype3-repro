import { c0239 } from './C0239.ts';

const LABELS = ['depth template', 'target', 'position reason annotation', 'line'];

/** Panel name disabled info size toggle. */
export function c0423(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 19 ? 'collapse' : 'panel';
	return label + result + c0239(result.slice(1));
}
