var img=document.querySelector('#img')
var fn=document.querySelector('#fn')
var em=document.querySelector('#em')
var ph=document.querySelector('#ph')
var gen=document.querySelector('#gen')
fn.innerHTML=''
em.innerHTML=''
ph.innerHTML=''
gen.innerHTML=''
async function fetchuser(){
    var rawRes=await fetch('https://randomuser.me/api/')
    var res=await rawRes.json();
    console.log(res)
    var user=res.results[0]
    img.src=user.picture.large;
    fn.innerHTML=`${user.name.title}.${user.name.first} ${user.name.last}`;
    em.innerHTML=user.email;
    ph.innerHTML=user.phone;
    gen.innerHTML=user.gender;

}
fetchuser()