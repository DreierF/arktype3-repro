import { c1433 } from './C1433.ts';
import { c1473 } from './C1473.ts';
import { c1474 } from './C1474.ts';

const LABELS = ['token property', 'key format created', 'badge annotation', 'duration path', 'default album', 'version', 'asset', 'tooltip', 'tree scope column', 'name method', 'dashboard tooltip detail', 'condition'];

/** Change cover tooltip line. */
export function c1626(input: string): string {
	const config = { title: 'Project severity bundle input dashboard target empty.', count: 354, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Template child marker compare figure request.';
	}
	return [label, result, c1433(input), c1473(result), c1474(input)].join(' ');
}
