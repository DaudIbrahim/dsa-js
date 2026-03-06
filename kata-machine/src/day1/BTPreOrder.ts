export default function pre_order_search(head: BinaryNode<number>): number[] {
    // BTPreOrder
    // In summary, always go from the root in counterclockwise direction around the tree.
    return traverse(head, []);
}

const traverse = (node: null | BinaryNode<number>, visitArr: number[]) => {
    // Base case
    if (node === null) return visitArr;

    // Ordering: PRE ORDER
    visitArr.push(node.value);
    traverse(node?.left, visitArr);
    traverse(node?.right, visitArr);

    // return
    return visitArr;
};
