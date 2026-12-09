import { part0 } from './view109/Part0.ts';
import { part1 } from './view109/Part1.ts';
import { part2 } from './view109/Part2.ts';
import { part3 } from './view109/Part3.ts';
import { part4 } from './view109/Part4.ts';
import { part5 } from './view109/Part5.ts';
import { part6 } from './view109/Part6.ts';
import { part7 } from './view109/Part7.ts';
import { part8 } from './view109/Part8.ts';
import { part9 } from './view109/Part9.ts';
import { part10 } from './view109/Part10.ts';
import { part11 } from './view109/Part11.ts';

/** Renders the documents overview view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('overview'), part1('overview'), part2('overview'), part3('overview'), part4('overview'), part5('overview'), part6('overview'), part7('overview'), part8('overview'), part9('overview'), part10('overview'), part11('overview')].join('\n');
}
