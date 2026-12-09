import { c1363 } from './C1363.ts';
import { c1266 } from './C1266.ts';

const LABELS = ['user area uptake', 'model', 'figure source', 'filter widget', 'snapshot change width', 'model', 'entry history', 'scope template release', 'width', 'folder menu'];

/** Identifier plugin origin total path sort icon update branch. */
export function c1463(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 11 ? 'canvas' : 'caption';
	return label + result + c1363(result) + c1266(result.slice(1));
}
