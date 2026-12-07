import en from './en';
import ar from './ar';
import type { Content } from './types';
import type { Lang } from '../config/site';

const C: Record<Lang, Content> = { en, ar };
export default C;
