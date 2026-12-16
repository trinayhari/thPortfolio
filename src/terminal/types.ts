export type Project = {
  id: string;
  name: string;
  path: string;
  draft?: boolean;
  link?: string;
  subtitle: string;
  role: string;
  status: string;
  period: string;
  stack: string[];
  desc: string;
  tags: string[];
  keywords: string[];
  sections: { label: string; body: string }[];
  /** outside links (repo, package, live site) shown on the card */
  links?: ExtLink[];
};

export type Experience = {
  id: string;
  path: string;
  title: string;
  company: string;
  period: string;
  desc: string;
  tags: string[];
  keywords: string[];
  bullets: string[];
};

export type KV = { k: string; v: string };

export type ExtLink = { label: string; href: string };

export type CardProject = {
  name: string;
  /** outside links (repo, package, live site) shown under the stack */
  links?: ExtLink[];
  path: string;
  subtitle: string;
  status: string;
  role?: string;
  period?: string;
  meta?: KV[];
  stack: string[];
  sections: { label: string; body: string }[];
};

export type ListItem = {
  title: string;
  meta: string;
  desc: string;
  tags: string[];
  action: string;
  cmd: string;
};

/**
 * One piece of a post body. A plain string is a paragraph; the rest are the
 * few things a technical post needs beyond prose. Media paths are site paths
 * under public/, e.g. /media/diagrammar/demo.mp4.
 */
export type PostPart =
  | string
  | { t: 'h'; text: string }
  | { t: 'code'; text: string; caption?: string }
  | { t: 'img'; src: string; alt: string; caption?: string }
  | { t: 'video'; src: string; poster?: string; alt: string; caption?: string }
  | { t: 'links'; items: ExtLink[] };

export type BlogPost = {
  id: string;
  path: string;
  title: string;
  /** ISO date, e.g. 2026-10-13 */
  published: string;
  readTime: string;
  /** the one line a reader sees before anything else */
  preface: string;
  desc: string;
  tags: string[];
  paras: PostPart[];
};

export type PreLine ={ text: string; tone?: 'accent' | 'dim' | 'dir' };

export type Block =
  | { t: 'text'; paras: string[] }
  | { t: 'note'; text: string }
  | { t: 'pre'; caption?: string; lines: PreLine[] }
  | { t: 'card'; project: CardProject }
  | { t: 'post'; post: BlogPost }
  | { t: 'list'; items: ListItem[] }
  | { t: 'grid'; cells: KV[] }
  | { t: 'defs'; rows: KV[] }
  | { t: 'links'; actions: { label: string; cmd: string }[] };

export type Answer = { tools: string[]; blocks: Block[] };

export type Entry = {
  id: number;
  query: string;
  tools: string[];
  toolsShown: number;
  blocks: Block[];
  phase: 'tools' | 'stream' | 'done';
};
