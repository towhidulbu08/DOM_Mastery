/*
//*?  5  Phases of Dom Manipulation:

01.What is DOM ✅, is DOM a part of js or browser? is DOM a object , is DOM a api of Browser
00. property, node, methods 
02. Selection of HTML Elements ✅ 
03. HTML Manipulation (Change the Html) ✅  
04. Css Manipulation (Change the Css) ✅
05. Event Listeners(Event Handling) ✅ 


--------------------------

//*!Questions:
00. What is Window in Js?
01. What is DOM , DOM vs BOM
02. Event Listener vs Event handler
03. Event Bubbling and Event Capturing


---------------------------


//*NOTE: DOM, BOM and Js core is a part of Window object

---------------------------

*/

// let h1 = document.querySelector("h1");

// h1.innerHTML = "paste kore dao ";

// let p = document.querySelector("p");

// p.innerHTML = "lorem 30  ";

// let a = document.querySelector("h1");

// a.style.backgroundColor = "#FFDD56";
// a.style.color = "#fff";
// let p = document.querySelector("p");

// p.style.backgroundColor = "#FFDD56";
// p.style.color = "#345623";

// let h1 = document.querySelector("h1");

// h1.addEventListener("click", () => {
//   h1.style.backgroundColor = "#ffaacc";
// });

let btn = document.querySelector("button");
let offBtn = document.querySelector(".offButton ");
let box = document.querySelector("p");

btn.addEventListener("click", () => {
  box.style.scale = "1";
});
offBtn.addEventListener("click", () => {
  box.style.scale = "0.5";
});
