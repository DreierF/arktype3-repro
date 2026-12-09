import { part0 } from './view084/Part0.ts';
import { part1 } from './view084/Part1.ts';
import { part2 } from './view084/Part2.ts';
import { part3 } from './view084/Part3.ts';
import { part4 } from './view084/Part4.ts';
import { part5 } from './view084/Part5.ts';

/** Renders the workspace agent-edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('agent-edit'), part1('agent-edit'), part2('agent-edit'), part3('agent-edit'), part4('agent-edit'), part5('agent-edit')].join('\n');
}
