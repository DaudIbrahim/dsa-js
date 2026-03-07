export default function compare(
    a: BinaryNode<number> | null,
    b: BinaryNode<number> | null,
): boolean {
    return traverseAndCompare(a, b);
}

const traverseAndCompare = (
    nodeA: null | BinaryNode<number>,
    nodeB: null | BinaryNode<number>,
): boolean => {
    // Both are null
    if (nodeA === null && nodeB === null) return true;

    // Either of them are null
    if (nodeA === null || nodeB === null) return false;

    // Compare value
    if (nodeA.value !== nodeB.value) return false;

    // // Depth First Traversal
    return (
        traverseAndCompare(nodeA.left, nodeB.left) &&
        traverseAndCompare(nodeA.right, nodeB.right)
    );
};
