
const Mysymbol= symbol("@");


const user A= {
    name : "Munu",
    id :"123",
    location : "BBSR",
    isActive : true,
    mysymbol: "@"

    Introduction:function(){
        console.log:("Hi i'm Munu");
    },

    fullName: {
        FirstName:"Munu",
        LastName:"Sahoo"

        FatherName:{
            FirstName:"Bhabagrahi",
            LastName:"Sahoo"
        }
    }
    
}
console.log(user_A.FullName.FirstName);

console.log(user A.name);
console.log(user A.id);
console.log(user A.location);
user_A.Introduction();

console.log(user A["isActive"]);

user_A.id=1005;
user_A.location="Hyd"
console.log(user_A.id);
console.log(user_A.location);

Object.freeze(User_A)
user_A.id=2124;
console.log(user_A.id);
console.log(user_A.location);

