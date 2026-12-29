for(let i=1;i<=10;i++)
    console.log(`5x${i}=${5*i}`)
 for(let i=1;i>=1;i--)
 {
    if(i % 2===0)
        {

        console.log(i)
    
    }
 }

 for(let i=1;i<=100;i++){

    if(i % 5==0)
        {
 console.log(i)
}
}
let sum=0
for(let i=1;i<=100;i++)
    sum += i
console.log(sum)
let sum=0
for(let i=1;i<=50;i++)
{
if(i % 3===0 || i % 5===0)
{
sum += i
}
}
console.log(sum)

let n=92342
let count=0
while(n>0)
    {
n = Math.floor(n/10)
console.log(n)
count += 1
}
console.log(count)
let n=12345
let rev=0
while(n>0)
{
    rev=rev*10+(n/10)
    console.log(n)
    count += 1
}