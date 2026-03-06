export default function post_order_search(head: BinaryNode<number>): number[] {
    // BTPostOrder
    // In summary, always go from the root in counterclockwise direction around the tree.
    return traverse(head, []);
}

const traverse = (node: null | BinaryNode<number>, visitArr: number[]) => {
    // Base case
    if (node === null) return visitArr;

    // Ordering: POST ORDER
    traverse(node?.left, visitArr);
    traverse(node?.right, visitArr);
    visitArr.push(node.value);

    // return
    return visitArr;
};
