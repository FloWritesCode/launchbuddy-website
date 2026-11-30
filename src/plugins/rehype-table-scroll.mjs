/**
 * Wraps every markdown table in a focusable scroll container so wide tables scroll sideways on
 * narrow screens instead of squeezing columns or overflowing the article column.
 */
export default function rehypeTableScroll() {
  const wrap = (parent) => {
    parent.children = parent.children.map((node) => {
      if (node.type !== 'element') return node;
      if (node.tagName !== 'table') {
        wrap(node);
        return node;
      }
      return {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: 'Table' },
        children: [node],
      };
    });
  };

  return (tree) => wrap(tree);
}
