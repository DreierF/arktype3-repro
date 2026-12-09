import { part0 } from './view085/Part0.ts';
import { part1 } from './view085/Part1.ts';
import { part2 } from './view085/Part2.ts';
import { part3 } from './view085/Part3.ts';

/** Renders the workspace agent-roles view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('agent-roles'), part1('agent-roles'), part2('agent-roles'), part3('agent-roles')].join('\n');
}
