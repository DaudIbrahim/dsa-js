export default function in_order_search(head: BinaryNode<number>): number[] {
    // BTInOrder
    // In summary, always go from the root in counterclockwise direction around the tree.
    return traverse(head, []);
}

const traverse = (node: null | BinaryNode<number>, path: number[]) => {
    // Base Case
    if (node === null) return path;

    // Ordering: In ORDER
    traverse(node?.left, path);
    path.push(node.value);
    traverse(node?.right, path);

    return path;
};
