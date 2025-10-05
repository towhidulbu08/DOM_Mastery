/*

01.DOM✅
02.Selection ✅



-----------------------




//*! Questions:



00. HTMLCollection vs NodeList

01. What is node , Different types of nodes?, what is NodeList

Ans: A NodeList is a simple list of DOM elements or collection of nodes(Dom elements) you got from the webpage. but it's not a full real array.

creation: Returned by Dom methods like querySelectorAll()

type: object(specifically a Nodelist)

indexable:yes(like NodeList[0])

length Propety:yes

Array Methods: No (older NodeList) or some (modern  NodeLists have forEach)

loopable: Yes(with for,sometimes forEach)

Static/Dynamic: Usually static(doesnot auto-update if Dom changes)

Convert to Array: Needed if you want full Array methods(Array.from(nodelist) or [...nodelist])


02. Difference between node and elements, NodeList and Array

 

------------------------------

*/

/* let a = document.querySelectorAll("div");

//*? Array methods and looping
 
01.for (num of a) {
   console.log(a.length);
 }

 console.log(a);

 02.a.forEach((element) => {
   console.log("yes");
 });

  ---------------------

//*? NoteList to Array
 01.console.log([...a]);

 02.console.log(Array.from(a))

 */

//? Element Selection:

/*
 
01.getElementsByTagName()=>return HtmlCollection


let a = document.getElementsByTagName("div");

 console.log(a);

 --------------

 02.getElementById()=> return single dom element or null

 console.log(document.getElementById("heading"));


 ---------------

 03.getElementsByClassName()=> return HtmlCollection

 console.log(document.getElementsByClassName("hi"));


console.log(
document.querySelector("#heading") === document.getElementById("heading")
);


04.querySelector()=> return single  dom element or null

 console.log(document.querySelector("#heading"))

05.querySelectorAll()=> retun NodeList

 console.log(document.querySelectorAll(".hi"));


NOTE: you can select any tag , id or class by single method querySelector() or querySelectorAll() 

*/

//?Parent-Child Relation

/*
      

     01. firstChild
     02. lastChild
     03. siblings  
     
     


*/

let parent = document.querySelector("#parent");

console.log(parent.children);
// console.log(parent.lastChild);

//
