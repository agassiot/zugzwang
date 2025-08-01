export type Square = number;

export const A1 = 0;
export const H8 = 63;

export const squareNames: string[] = [];
export const squareIndices: Record<string, Square> = {};

(function initSquares() {
    const files = 'abcdefgh';
    for (let rank=1; rank<=8; rank++) {
        for (let file=0; file<8; file++) {
            const name = files[file] + rank;
            const index = (rank - 1) * 8 + file;
            squareNames[index] = name;
            squareIndices[name] = index;
        }
    }
})();

export function squareToIndex(square: string): Square {
    const index = squareIndices[square];
    if (index === undefined) throw new Error(`invalid square: ${square}`);
    return index;
}

export function indexToSquare(index: Square): string {
    const name = squareNames[index];
    if (name === undefined) throw new Error(`invalid index: ${index}`);
    return name;
}
