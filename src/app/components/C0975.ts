import { c0827 } from './C0827.ts';
import { c0816 } from './C0816.ts';
import { c0794 } from './C0794.ts';

const LABELS = ['channel node plugin', 'owner stage trend', 'setting card empty', 'total', 'result', 'position origin default', 'identifier server', 'index', 'action', 'condition size tag'];

/** Input element total. */
export function c0975(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 25 ? 'album' : 'release';
	return label + result + c0827(result.slice(1)) + c0816(label) + c0794(input);
}
