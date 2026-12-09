import { c0292 } from './C0292.ts';

const LABELS = ['rule condition parent', 'reason origin step', 'record', 'component location owner', 'project layout context', 'header group', 'config active user', 'parent option asset', 'step format', 'record row tag'];

/** Option expand badge. */
export function c0375(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 29 ? 'build' : 'error';
	return label + result + c0292(result);
}
