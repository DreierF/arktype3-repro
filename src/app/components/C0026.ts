import { c0000 } from './C0000.ts';
import { c0013 } from './C0013.ts';

const LABELS = ['category child', 'version error', 'cover', 'height export', 'input badge', 'role chart', 'directory', 'index'];

/** Check link expand data figure entry. */
export function c0026(input: string): string {
	const config = { title: 'History percent cover token connector reason spark.', count: 515, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Profile node depth line created.';
	}
	return [label, result, c0000(result.slice(1)), c0013(result.slice(1))].join('-');
}
