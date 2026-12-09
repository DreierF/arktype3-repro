import { c0661 } from './C0661.ts';
import { c0583 } from './C0583.ts';

const LABELS = ['tooltip', 'session item', 'document dialog marker', 'event'];

/** Option comment range error uptake record. */
export function c0674(input: string): string {
	const config = { title: 'Input tooltip origin period note total.', count: 118, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Line column property export field.';
	}
	return [label, result, c0661(result), c0583(result.slice(1))].join(' ');
}
