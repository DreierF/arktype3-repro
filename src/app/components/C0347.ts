import { c0307 } from './C0307.ts';
import { c0282 } from './C0282.ts';

const LABELS = ['template', 'message key', 'result', 'remark', 'period exterior', 'loading', 'import option', 'source compare owner', 'branch', 'page percent'];

/** Canvas group child menu origin period archive issue. */
export function c0347(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 36 ? 'remark' : 'selection';
	return label + result + c0307(result) + c0282(result);
}
