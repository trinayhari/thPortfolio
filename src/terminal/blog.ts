import type { BlogPost } from './types';

/** Canonical origin — share links and link-preview tags point here. */
export const SITE_URL = 'https://www.trinay.me';

/** The path a post is shared at, e.g. /blog/eval-tasks. */
export const postPath = (id: string) => '/blog/' + id;

/** OCT 13, 2026 — the terminal's date style. */
export const postDate = (b: BlogPost) =>
  new Date(b.published + 'T00:00:00Z')
    .toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    .toUpperCase();

export const BLOG: BlogPost[] = [
  {
    id: 'diagrammar',
    path: 'blog/diagrammar.md',
    title: 'Diagrammar: one standard for how AI agents draw diagrams',
    published: '2026-12-16',
    readTime: '3 min read',
    preface: 'Ask 3 AI agents for a diagram and you\'ll get 3 different things.',
    desc: 'Mermaid, ASCII art, or a PNG you can\'t edit. There\'s no standard for how agents draw diagrams, so I built one: an open-source MCP server and live editor where agents draw, you drag, and you\'re both working on the same file.',
    tags: ['agents', 'mcp', 'open source'],
    paras: [
      'Ask 3 AI agents for a diagram and you\'ll get 3 different things: Mermaid, ASCII art, or a PNG you can\'t edit.',
      'There\'s no standard for how agents draw diagrams. So I built one.',
      'Diagrammar is an open-source MCP server and live editor. Agents draw, you drag, and you\'re both working on the same file.',
      {
        t: 'video',
        src: '/media/diagrammar/demo.mp4',
        poster: '/media/diagrammar/demo-poster.jpg',
        alt: 'Claude Code draws an AWS checkout diagram over MCP, then a person drags a node and the code updates',
        caption: 'Claude Code draws a diagram over MCP. Its edits show up live, marked in pink, one click to undo. Drag a node and the code updates.',
      },
      { t: 'h', text: 'Try it' },
      'Try it in one line:',
      { t: 'code', text: 'npx diagrammar serve' },
      'Add it to Claude Code:',
      { t: 'code', text: 'claude mcp add diagrammar -- npx -y diagrammar mcp --dir ./diagrams' },
      'It also works with Codex, Cursor and Claude Desktop. It has the official AWS, Azure, GCP and Kubernetes icons. It also imports Terraform, Kubernetes, Helm and Mermaid.',
      { t: 'h', text: 'From Terraform to a diagram' },
      'Point it at your Terraform and it draws your architecture with real AWS Cloud, Region, VPC and subnet boundaries. Drag anything and the `.dg` file updates.',
      {
        t: 'img',
        src: '/media/diagrammar/terraform-aws.png',
        alt: 'A diagram imported from Terraform: an AWS us-east-1 boundary holding an S3 bucket, a VPC with a public subnet, an RDS instance and an EC2 web server, security groups, and a Lambda function with its IAM role',
        caption: 'Imported from Terraform with diagrammar import terraform, dark theme.',
      },
      'Under the hood every diagram is a short text file, so it lives in your repo next to the code it describes and shows up in a diff like anything else. Layout is automatic, and when the agent edits again it keeps the layout you dragged into place.',
      { t: 'h', text: 'Links' },
      'It\'s open source and MIT licensed. Try it, break it, and tell me what it gets wrong.',
      {
        t: 'links',
        items: [
          { label: 'github.com/trinayhari/diagrammar', href: 'https://github.com/trinayhari/diagrammar' },
          { label: 'npm: diagrammar', href: 'https://www.npmjs.com/package/diagrammar' },
        ],
      },
    ],
  },
  {
    id: 'eval-tasks',
    path: 'blog/eval-tasks.md',
    title: 'Keeping agent skills alive as models change',
    published: '2026-10-13',
    readTime: '5 min read',
    preface: 'Our models are evolving. Our skills are not.',
    desc: 'Agent skills are written for one model and one version of the tools, then left alone while both move on. What it takes to test whether they still work, and why getting the eval tasks accurate is the tough part.',
    tags: ['agents', 'skills', 'evals'],
    paras: [
      'Teams are giving their agents skills: markdown files of procedures, conventions and hard-won gotchas that an agent loads when the work calls for it. Every one of those skills was written against a particular model, a particular version of the tools it describes and a particular set of requirements. Then the model changes. A new one ships every few months, noticeably more capable than the last, and the skills stay exactly as they were. A recovery checklist written to steer a weaker model may now be dead weight, or may actively get in the way. A runbook that says a deploy finishes immediately stays in place after the CLI makes deploys asynchronous. Our models are evolving. Our skills are frozen at the moment someone wrote them.',
      'Nobody notices, because nothing tests a skill. Product tests check the product, not the agent using it. Picture an agent told to deploy revision r17 to a preview environment and leave production alone. Every integration test can pass while the agent picks the wrong project, or reports success on a deployment that is still queued. Linting the markdown will not catch that either. The only way to know whether a skill still works is to run the agent and check what it actually did, meaning the tool calls it made and the state it left behind, not the story it tells in the transcript.',
      'The method I have been researching is a paired comparison. Run the same task on the same model against the same fixture, once with the skill and once without, and repeat it. Then change one thing at a time: the model, the tool version, or a proposed revision to the skill. Facts and policy stay in every arm, and only the optional procedure is removed, because otherwise you are measuring missing information rather than whether the guidance helps. When a model upgrade lands, the question is not whether the new model is better. It is whether the old instructions still help, have become dead weight, or now get in the way.',
      'Which brings me to the part that is genuinely tough: getting the task itself to be accurate. An eval is only as good as the task behind it, and a task can mislead you quietly in a lot of ways. It can be easy enough that the model passes without the skill, in which case you are measuring the base model rather than the guidance. It can be impossible, underspecified, or unrelated to what the skill actually teaches. Its fixture can drift from the real system it stands in for. Its grader can accept a claimed success when nothing changed, or fail a valid solution that took a different path. Every one of those failures still produces a clean-looking green check.',
      'And accuracy does not hold still. The same model upgrades that make skills stale also turn last month’s discriminating task into this month’s tie, and every tool release can leave a fixture describing a system that no longer exists. So eval tasks have to be managed like the code they protect. They need owners and a lifecycle: draft, accepted, quarantined, retired. They should come from real incidents and from the moments an operator had to correct an agent, not be generated from the skill itself. And before anyone trusts a task to pass with the skill, it has to show it can fail without it.',
      'Tools like Promptfoo, Braintrust, LangChain and Tessl already do the running well, so I do not think the scarce thing is another eval runner. The scarce thing is the ongoing work of keeping skills current with the models that read them, and keeping the tasks that check them accurate as everything moves. A green check is only a claim. The task is the evidence behind it.',
    ],
  },
];

/** The terminal command a shared URL stands for, or null for the home screen. */
export function commandForPath(pathname: string): string | null {
  const m = pathname.replace(/\/+$/, '').match(/^\/blog(?:\/([^/]+))?$/);
  if (!m) return null;
  const post = m[1] && BLOG.find((b) => b.id === decodeURIComponent(m[1]));
  return post ? 'open blog/' + post.id : '/blog';
}
