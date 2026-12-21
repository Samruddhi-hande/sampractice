let arr =[{name:"sam",age:8},
    {name:"sat",age:2},
    {name:"sass",age:29},
    {name:"sff",age:59},
    {name:"shh",age:39},
]
let filt =arr.filter((e)=>{
    return e.age<30;
});
console.log(filt.map((e)=>e.name));