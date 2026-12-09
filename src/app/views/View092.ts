import { part0 } from './view092/Part0.ts';
import { part1 } from './view092/Part1.ts';
import { part2 } from './view092/Part2.ts';
import { part3 } from './view092/Part3.ts';
import { part4 } from './view092/Part4.ts';
import { part5 } from './view092/Part5.ts';
import { part6 } from './view092/Part6.ts';
import { part7 } from './view092/Part7.ts';
import { part8 } from './view092/Part8.ts';

/** Renders the workspace webhooks view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('webhooks'), part1('webhooks'), part2('webhooks'), part3('webhooks'), part4('webhooks'), part5('webhooks'), part6('webhooks'), part7('webhooks'), part8('webhooks')].join('\n');
}
