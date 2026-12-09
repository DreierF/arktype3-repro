import { part0 } from './view086/Part0.ts';
import { part1 } from './view086/Part1.ts';
import { part2 } from './view086/Part2.ts';
import { part3 } from './view086/Part3.ts';
import { part4 } from './view086/Part4.ts';
import { part5 } from './view086/Part5.ts';
import { part6 } from './view086/Part6.ts';
import { part7 } from './view086/Part7.ts';
import { part8 } from './view086/Part8.ts';
import { part9 } from './view086/Part9.ts';
import { part10 } from './view086/Part10.ts';

/** Renders the workspace agent-run view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('agent-run'), part1('agent-run'), part2('agent-run'), part3('agent-run'), part4('agent-run'), part5('agent-run'), part6('agent-run'), part7('agent-run'), part8('agent-run'), part9('agent-run'), part10('agent-run')].join('\n');
}
