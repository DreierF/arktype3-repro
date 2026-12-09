import { c2490 } from './C2490.ts';
import { c2480 } from './C2480.ts';

const LABELS = ['import', 'identifier trend model', 'unit', 'parent', 'compare state author', 'method', 'detail', 'target version step', 'period chart', 'button record identifier', 'clock percent', 'server token'];

/** Index option comment step. */
export function c2654(input: string): string {
	const config = { title: 'Dialog active total item owner duration widget.', count: 365, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Rule type export warning history rating layout field.';
	}
	return [label, result, c2490(result), c2480(label)].join('-');
}
