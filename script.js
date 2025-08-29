console.log('just buy...');
let hero = document.querySelector(".hero-section")
let back =document.querySelector(".backbtn")
var img = ["url('images/hero2.jpg')", "url('images/hero3.jpg')", "url('images/hero4.jpg')", "url('images/hero5.jpg')"]
var i = 0;
document.querySelector(".nextbtn").addEventListener('click',function(){
    if (i <= img.length - 2) {
        i = ++i;
    }
    else {
        back.addEventListener("click",function(){
            img=--img;
        })
    }
    document.body.style.backgroundImage = img[i]
   
});