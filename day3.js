//task 1
// for(let i=1; i<=20; i++){
//     console.log(i);
// }
//task 2
// for(let i=1;i<=20;i+=2){
//     console.log(i);
// }
//task 3
// for(let i=0;i<=20;i+=2){
//     console.log(i);
// }
//task 4
// for(let i=0;i<=30;i+=5){
//     console.log(i);
// }
//task 5
// let sum=0;
// for(let i=1;i<=10;i++){
//     sum+=i;
// }
//   console.log(sum);
//task 6
// let sum=0;
// for(let i=0;i<=20;i++){
//     if(i%2==0){
//         sum+=i;
       
//     }
// }
//  console.log(sum);
//task 7
// let sum=0;
// for(let i=0;i<=20;i++){
//     if(i%2!=0){
//         sum+=i;
//     }
// }
// console.log(sum);
//task 8
// let sum=0;
//  for(let i=0;i<=25;i+=5){
//     sum+=i;
//  }
//  console.log(sum);
//task 9
// sum=0;
// fact=1;
// for(let i=1;i<=20;i++){
//     fact=fact*i;
//     sum=sum+i/fact;
// }
// console.log(sum);
//task 10
sum=0;
fact=1;
for(let i=1;i<=20;i++){
    fact=fact*i;
    if(i%2==0){
        let z=i/2;
        sum+=(2*z)/fact;
    }
}
console.log(sum);
//task 11
// sum=0;
// fact=1;
// for(let s =1; s<=20;s+=2){
//     fact=fact*2;
//     sum=sum+s/fact;
// }
// console.log(sum);

