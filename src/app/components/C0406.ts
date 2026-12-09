import { c0244 } from './C0244.ts';
import { c0222 } from './C0222.ts';

const LABELS = ['marker', 'line component', 'exterior status query', 'period', 'input warning component', 'error user', 'preview'];

/** Marker search sort remark. */
export function c0406(input: string): string {
	const config = { title: 'Option style query.', count: 957, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Method report issue name revision event spark.';
	}
	return [label, result, c0244(label), c0222(result.slice(1))].join('/');
}
