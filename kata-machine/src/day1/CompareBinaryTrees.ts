export default function compare(
    a: BinaryNode<number> | null,
    b: BinaryNode<number> | null,
): boolean {
    // CompareBinaryTrees
    return traverseAndCompare(a, b);
}

const traverseAndCompare = (
    a: BinaryNode<number> | null,
    b: BinaryNode<number> | null,
): boolean => {
    // Both are null
    if (a === null && b === null) return true;

    // both are node
    if (a !== null && b !== null && a?.value !== b?.value) return false;

    // either of them are null
    if (a === null) return false;
    if (b === null) return false;

    // traverseAndCompare
    if (traverseAndCompare(a?.left, b?.left)) {
        return traverseAndCompare(a?.right, b?.right);
    } else {
        return false;
    }
};
