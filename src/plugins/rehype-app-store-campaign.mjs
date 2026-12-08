/**
 * Points every LaunchBuddy App Store link in a blog post at that post's App Store campaign, so App
 * Store Connect can attribute installs to the article. Has to run after rehypeGuideCta so the
 * mid-article call-out is tagged too. Astro only parses inline HTML after user plugins, so
 * hand-written `<a href>` tags are still raw strings here. Does nothing without a provider token.
 *
 * @param {{ providerToken: string, matches: (href: string) => boolean, hrefFor: (slug: string) => string }} options
 */
export default function rehypeAppStoreCampaign({ providerToken, matches, hrefFor }) {
  const visit = (node, href) => {
    if (node.type === 'element' && node.tagName === 'a' && matches(String(node.properties?.href ?? ''))) {
      node.properties.href = href;
    } else if (node.type === 'raw') {
      node.value = node.value.replace(/href="([^"]+)"/g, (attribute, url) =>
        matches(url) ? `href="${href}"` : attribute,
      );
    }
    node.children?.forEach((child) => visit(child, href));
  };

  return (tree, file) => {
    const path = file.path ?? '';
    if (!providerToken || !path.includes('/content/blog/')) return;
    const slug = path.split('/').pop().replace(/\.md$/, '');
    visit(tree, hrefFor(slug));
  };
}
