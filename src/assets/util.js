export function range(start, end, step) {
    const output = []
    if(end === null){
        end = start
        start = 0
    }

    for (let i = start; start <= end; start+=step){
        output.push(i)
        
    }

    return output
}

console.log(range(2))