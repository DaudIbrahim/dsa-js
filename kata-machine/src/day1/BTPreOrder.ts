export default function pre_order_search(head: BinaryNode<number>): number[] {
    // BTPreOrder
    // In summary, always go from the root in counterclockwise direction around the tree.
    return traverse(head, []);
}

const traverse = (node: null | BinaryNode<number>, path: number[]) => {
    // Base Case
    if (node === null) return path;

    // Ordering: PRE ORDER
    path.push(node.value);
    traverse(node?.left, path);
    traverse(node?.right, path);

    return path;
};
