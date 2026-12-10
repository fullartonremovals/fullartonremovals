document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.querySelector(".menu-toggle");
 const nav=document.querySelector(".nav");
 if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("show");toggle.setAttribute("aria-expanded",String(open));});}
 document.querySelectorAll(".has-dropdown > .nav-link").forEach(link=>{
   link.addEventListener("click",e=>{
     if(window.matchMedia("(max-width: 960px)").matches){
       e.preventDefault();const item=link.parentElement;item.classList.toggle("open");
     }
   });
 });
 document.querySelectorAll(".faq button").forEach(button=>{
   button.addEventListener("click",()=>{const item=button.closest(".faq");item.classList.toggle("open");button.setAttribute("aria-expanded",String(item.classList.contains("open")));});
 });
 const year=document.querySelector("[data-year]");if(year)year.textContent=new Date().getFullYear();
});
