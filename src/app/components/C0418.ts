import { c0254 } from './C0254.ts';
import { c0260 } from './C0260.ts';

const LABELS = ['cover request uptake', 'detail', 'dialog label', 'value', 'panel', 'party log document', 'label'];

/** Owner record table position loading test. */
export function c0418(input: string): string {
	const config = { title: 'Label template token.', count: 244, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Identifier active module spark widget event selection option.';
	}
	return [label, result, c0254(input), c0260(result.slice(1))].join(' ');
}
