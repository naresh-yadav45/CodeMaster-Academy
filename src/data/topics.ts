import type { Lang, Topic } from './types';
import c from './topics-c';
import cpp from './topics-cpp';
import java from './topics-java';
import python from './topics-python';
import js from './topics-js';
import ts from './topics-ts';

export const allTopics: Topic[] = [...c, ...cpp, ...java, ...python, ...js, ...ts];
export const topicsFor = (l: Lang) => allTopics.filter((t) => t.lang === l);
export const topicBy = (l: Lang, slug: string) => allTopics.find((t) => t.lang === l && t.slug === slug);
