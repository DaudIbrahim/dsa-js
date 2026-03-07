export default function post_order_search(head: BinaryNode<number>): number[] {
    // BTPostOrder
    // In summary, always go from the root in counterclockwise direction around the tree.
    return traverse(head, []);
}

const traverse = (node: null | BinaryNode<number>, path: number[]) => {
    // Base Case
    if (node === null) return path;

    // Ordering: POST ORDER
    traverse(node?.left, path);
    traverse(node?.right, path);
    path.push(node.value);

    return path;
};
