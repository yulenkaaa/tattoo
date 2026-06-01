///Burger_menu
$(document).ready(function(){
 $('.header_burger').click(function(event){
  $('.header_burger,.header_menu').toggleClass('active');
  $('body').toggleClass('lock');
 });
});



///FAQ
const items = document.querySelectorAll('.fq_content');

items.forEach(item => {
  item.querySelector('button').addEventListener('click', () =>{
    item.classList.toggle('active');
  });
});



