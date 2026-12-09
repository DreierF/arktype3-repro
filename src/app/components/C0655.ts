import { c0580 } from './C0580.ts';
import { c0524 } from './C0524.ts';
import { c0594 } from './C0594.ts';

const LABELS = ['directory', 'party', 'severity', 'index', 'view error snapshot', 'thread session module', 'table language', 'source', 'spark language', 'meter active directory', 'step title'];

/** Component selection task identifier condition. */
export function c0655(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 13 ? 'order' : 'stage';
	return label + result + c0580(label) + c0524(label) + c0594(result.slice(1));
}
