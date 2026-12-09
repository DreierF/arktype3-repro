import { c2728 } from './C2728.ts';

const LABELS = ['line item anchor', 'uptake anchor alert', 'release clock severity', 'revision link', 'stage list connector', 'pattern dashboard review'];

/** Filter state row reason role element. */
export function c2751(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 12 ? 'issue' : 'module';
	return label + result + c2728(result);
}
