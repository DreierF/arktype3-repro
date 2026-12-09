import { c2945 } from '../../components/C2945.ts';
import { c1463 } from '../../components/C1463.ts';
import { c1616 } from '../../components/C1616.ts';

/** Build layout marker. */
export function part0(input: string): string {
	return ['Property percent folder.', c2945(input), c1463(input), c1616(input)].join(' | ');
}
