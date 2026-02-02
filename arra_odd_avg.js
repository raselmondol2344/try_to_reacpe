function oddAvarage (arr) {
    let odd = [];
    for (const number of arr)
    {
        if(number % 2 === 1)
        {
            // console.log(number);
            odd.push(number);
            
            
        }
        
    }

    let sum = 0;
    for (const number of odd)
    {
        sum = sum + number;

    }
    const count = odd.length;
    const avarage = sum/count;
    return avarage;

}

const arr = [7,5,3,5,6,8,9,2,4,6];
const avg = oddAvarage(arr);
console.log(avg);