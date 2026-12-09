import { c0638 } from './C0638.ts';
import { c0502 } from './C0502.ts';

const LABELS = ['message', 'info', 'tree range row', 'address', 'cover exterior owner'];

/** Message property time clock filter figure marker. */
export function c0702(input: string): string {
	const config = { title: 'Child history origin error percent connector dashboard property canvas.', count: 960, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Compare filter value error.';
	}
	return [label, result, c0638(result), c0502(result)].join('/');
}
