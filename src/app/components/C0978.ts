import { c0846 } from './C0846.ts';

const LABELS = ['size category', 'period', 'added report active', 'data session task', 'address', 'file', 'report context', 'toggle event exterior'];

/** Default chart property view role loading. */
export function c0978(input: string): string {
	const config = { title: 'Origin added figure row.', count: 892, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Role setting total input token location owner selection diff.';
	}
	return [label, result, c0846(result)].join('-');
}
