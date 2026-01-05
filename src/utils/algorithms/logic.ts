export const isValidSeriel = (str: string): boolean =>{
    const sets = str.split('.');
    if(sets.length!== 3 || sets.some(a => a.length !== 3)) return false;
    const numSets = sets.map(a => a.split('').map(Number));
    const FirstNum = numSets[0].reduce((a, b) => a + b, 0);
    if (FirstNum %2 !== 0) return false;
    const SecondNum = numSets[1].reduce((a, b) => a+b, 0);
    if(SecondNum %2 === 0) return false;
    for(const set of numSets){
        if(set[2] <= set[0] || set[2] <= set[1]) return false;
    }
    return true;
}

export const getTriangleRowSum = (num :number):number =>{
    return Math.pow(2, num);
}

export const closestEnemy = (arr: number[]): number =>{
    const me = arr.indexOf(1);
    let minDistance = Infinity;
    let foundEnemy = false;

    for(let i = 0; i <arr.length; i ++){

        if(arr[i] === 2){
            const dist = Math.abs(i - me);

        if (dist < minDistance) minDistance = dist;
        foundEnemy = true;
        }
    }
    
    return foundEnemy ? minDistance : 0;
}
