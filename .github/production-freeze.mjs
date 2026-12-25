import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

// Allow the current production content to rebuild while the redirect and
// release configuration go live. Previews stay available for verification.
if (process.env.CONTEXT === 'production' && Date.now() < Date.parse('2027-01-01T06:00:00Z')) {
  const tree = execFileSync('git', ['ls-tree', 'HEAD'], { encoding: 'utf8' })
    .split('\n').filter(line => !/\t(\.github|netlify\.toml)$/.test(line)).join('\n');
  // Frozen production tree with the patched SVG dependencies, excluding release operations.
  if (createHash('sha256').update(tree).digest('hex') !== '484b8c6e49b7472df195f0f849b25100c060b87a76dd3af643067398a2753670') {
    throw new Error('Production content is frozen until midnight Chicago time on January 1, 2027.');
  }
}
