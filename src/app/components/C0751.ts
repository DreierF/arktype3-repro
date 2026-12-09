import { c0725 } from './C0725.ts';
import { c0682 } from './C0682.ts';
import { c0625 } from './C0625.ts';

const LABELS = ['import alert height', 'status baseline', 'component setting', 'line template', 'percent option'];

/** Group connector total. */
export function c0751(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 15 ? 'check' : 'unit';
	return label + result + c0725(result.slice(1)) + c0682(result) + c0625(input);
}
