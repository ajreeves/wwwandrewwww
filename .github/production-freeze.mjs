import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

// Allow the current production content to rebuild while the redirect and
// release configuration go live. Previews stay available for verification.
if (process.env.CONTEXT === 'production' && Date.now() < Date.parse('2027-01-01T06:00:00Z')) {
  const tree = execFileSync('git', ['ls-tree', 'HEAD'], { encoding: 'utf8' })
    .split('\n').filter(line => !/\t(\.github|netlify\.toml)$/.test(line)).join('\n');
  // Production tree at 9c8f7ca, excluding release operations above.
  if (createHash('sha256').update(tree).digest('hex') !== '95b11dc86f86389cd4b6488763fab3eb365fbea67f16f49735bebff3b8d789d3') {
    throw new Error('Production content is frozen until midnight Chicago time on January 1, 2027.');
  }
}
