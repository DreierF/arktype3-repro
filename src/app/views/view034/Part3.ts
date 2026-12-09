import { c1878 } from '../../components/C1878.ts';
import { c0360 } from '../../components/C0360.ts';
import { c0105 } from '../../components/C0105.ts';
import { c1118 } from '../../components/C1118.ts';

/** Token detail module error time spark limit disabled. */
export function part3(input: string): string {
	return ['Content editor item document.', c1878(input), c0360(input), c0105(input), c1118(input)].join(' | ');
}
