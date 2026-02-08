//  function checkmarks(marks : number ,celebrateCb : any) {
//     setTimeout(() => {
//         if (marks >=90){
//         celebrateCb();

//         }
//     }, 3000);
//     console.log("function end");
//  }

//  function  celebrate(marks : number , cb:any) {
//     console.log("congrate")
//  }
//  checkmarks(98 , celebrate);



function checkmarksProm(marks : number){
   return new Promise ( (pass , fail) =>{
        setTimeout(() =>{
            if (marks > 90){
                pass("congrates");
            } else {
                fail("nalaik");

            }
        },3000);


    });

}
// checkmarksProm(88)
// .then(() =>console.log("congratzz"))
// .catch(()=>console.log("fail"))


try{
let res = await checkmarksProm(89 );
} catch (err) {
    console.log(err);
}