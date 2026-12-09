import { c1265 } from './C1265.ts';

const LABELS = ['export server remark', 'author order mode', 'document event', 'rating size dependency', 'result', 'document log hidden', 'category', 'user'];

/** Reason asset sort change. */
export function c1350(input: string): string {
	const config = { title: 'Created score count status category.', count: 649, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Stage error remark detail code check.';
	}
	return [label, result, c1265(input)].join('-');
}
