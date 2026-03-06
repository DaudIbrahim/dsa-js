export default function bfs(head: BinaryNode<number>, needle: number): boolean {
    // BTBFS
    // binary tree breadth first search

    const queue = [head];

    while (queue.length) {
        const node = queue.shift();
        if (node === undefined) return false;

        const { value, left, right } = node;
        if (value === needle) return true;
        if (left) queue.push(left);
        if (right) queue.push(right);
    }

    return false;
}
