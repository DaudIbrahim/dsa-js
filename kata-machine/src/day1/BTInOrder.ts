export default function in_order_search(head: BinaryNode<number>): number[] {
    // BTInOrder
    // In summary, always go from the root in counterclockwise direction around the tree.
    return traverse(head, []);
}

const traverse = (node: null | BinaryNode<number>, visitArr: number[]) => {
    // Base case
    if (node === null) return visitArr;

    // Ordering: IN ORDER
    traverse(node?.left, visitArr);
    visitArr.push(node.value);
    traverse(node?.right, visitArr);

    // return
    return visitArr;
};
