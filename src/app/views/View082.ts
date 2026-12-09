import { part0 } from './view082/Part0.ts';
import { part1 } from './view082/Part1.ts';
import { part2 } from './view082/Part2.ts';
import { part3 } from './view082/Part3.ts';
import { part4 } from './view082/Part4.ts';
import { part5 } from './view082/Part5.ts';
import { part6 } from './view082/Part6.ts';

/** Renders the workspace agent-config view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('agent-config'), part1('agent-config'), part2('agent-config'), part3('agent-config'), part4('agent-config'), part5('agent-config'), part6('agent-config')].join('\n');
}
