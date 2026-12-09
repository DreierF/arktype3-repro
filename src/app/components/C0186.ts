import { c0148 } from './C0148.ts';
import { c0164 } from './C0164.ts';

const LABELS = ['figure index action', 'label sort', 'style tree', 'bundle', 'width button', 'option disabled identifier'];

/** Tooltip content empty tree input. */
export function c0186(input: string): string {
	const config = { title: 'Session request directory.', count: 938, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Clock query empty date.';
	}
	return [label, result, c0148(result.slice(1)), c0164(result.slice(1))].join('/');
}
