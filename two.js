let users=[
    {uid:1,uname:"Ravi",gender:"Male"},
    {uid:2,uname:"Sita",gender:"Female"},
    {uid:3,uname:"Geeta",gender:"Female"},
    {uid:4,uname:"Mohan",gender:"Male"},
    {uid:5,uname:"Radha",gender:"Female"},
    {uid:6,uname:"Ajay",gender:"Male"},
    {uid:7,uname:"Arjun",gender:"Male"},
]
// Print only Female users
for (let user of users){ 
    if (user.gender ==="Female"){
    console.log(user.uname);
}
}  