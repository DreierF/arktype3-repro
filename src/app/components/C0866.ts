import { c0782 } from './C0782.ts';
import { c0667 } from './C0667.ts';

const LABELS = ['height', 'report', 'uptake', 'stage hidden status', 'row user figure', 'document', 'template exterior', 'method sort added', 'panel history document', 'rule'];

/** Date snapshot input column. */
export function c0866(input: string): string {
	const config = { title: 'Percent issue header card.', count: 200, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Channel cover asset model origin.';
	}
	return [label, result, c0782(result), c0667(label)].join(' ');
}
