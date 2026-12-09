import { c2611 } from './C2611.ts';

const LABELS = ['category task date', 'entry collapse', 'cover height expand', 'index spark', 'area height code', 'element location', 'field position export', 'comment plugin', 'description', 'toggle warning'];

/** Scope release key server. */
export function c2747(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 49 ? 'account' : 'module';
	return label + result + c2611(label);
}
