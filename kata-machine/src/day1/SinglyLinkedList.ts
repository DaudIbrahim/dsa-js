type Node<T> = {
    value: T;
    next?: Node<T>;
};

export default class SinglyLinkedList<T> {
    public length: number = 0;
    private head?: Node<T>;
    private tail?: Node<T>;

    constructor() {
        this.length = 0;
    }

    private createNode(value: T, next?: Node<T>): Node<T> {
        return { value, next };
    }
    

    // Prepend: To prepend means to add something at the beginning or before the existing content.
    prepend(item: T): void {
        const node = this.createNode(item, this?.head);

        if (this.length === 0) {
            this.head = this.tail = node;
            this.length += 1;
        } else {
            this.head = node;
            this.length += 1;
        }
    }

    // Append: To append means to add something at the end or after the existing content. Tail
    append(item: T): void {
        const node = this.createNode(item);

        // empty
        if (this.length === 0){
            this.head = this.tail = node;
            this.length += 1
            return
        }

        // non empty
        if (this.tail) {
            const previousTail = this.tail
            this.tail = node
            previousTail.next = node
            this.length += 1
        }
    }

    get(idx: number): T | undefined {

        // empty
        if (!this.head || !this.tail) {
            return undefined
        }

        // nonempty, len === 1
        if (this.head === this.tail){

            return idx === 0 ? this.head : undefined
        }


        

        let i = 0
        let node = this.head

        while(node) {
            if (i === idx) return node.value
            node = node?.next
            i += 1
        }

        return undefined
    }

    insertAt(item: T, idx: number): void {}


    removeAt(idx: number): T | undefined {
        const removeNodeAtIndex = this.get(idx)

        if (removeNodeAtIndex) {



        }
    }

    remove(item: T): T | undefined {}


    
}
