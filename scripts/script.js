new WOW({
    animateClass: 'animate__animated',
}).init();

const swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 0,
  centeredSlides: true,
  loop: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
   breakpoints: {
    0: {
      slidesPerView: 1,     
      centeredSlides: true,
      spaceBetween: 0,
    },
    424: {
      slidesPerView: 2,     
      centeredSlides: true,
      spaceBetween: 0,
    },
    768: {
      slidesPerView: 3,     
      centeredSlides: true,
      spaceBetween: 0,
    },
  },
});

document.getElementById("menus").onclick = function () {
  document.getElementById("burger").classList.add("open");
};

document.querySelectorAll("#burger *").forEach((item) => {
  item.onclick = () => {
    document.getElementById("burger").classList.remove("open");
  };
});

let more = document.getElementById('more-project');
let threeProjects = document.getElementById('three-projects');

more.addEventListener('click', () => {
  if (threeProjects.classList.contains('is-open')) {
    threeProjects.classList.remove('is-open');
    document.getElementById('more-projects-text').innerText = 'Посмотреть ещё 3 проекта';
  } else {
    threeProjects.classList.add('is-open');
    document.getElementById('more-projects-text').innerText = 'Скрыть проекты';
  }
});

$('#submit').click(() => {
  let name = $('#name')
  let number = $('#number')

  let hasError = false;
  $('.error-input').hide();
  if (!name.val()) {
      name.next().show();
      name.css('border-color', '#c30909')
      hasError = true;
  } else {
    name.css('border-color', '#ffffff');
  }
  if (!number.val()) {
      number.next().show();
      number.css('border-color', '#c30909')
      hasError = true;
  } else {
    number.css('border-color', '#ffffff');
  }

  if (!hasError) {
      $.ajax({
          method: "POST",
          url: "https://testologia.ru/checkout",
          data: { name: name.val(), phone: number.val()}
      })
      .done(function( msg ) {
          console.log( msg );

          if ((msg.success == 1) ) {
              $('.form-main').remove();
              $('.ready').css('display', 'flex');
          } else {
              alert('Возникла ошибка при отправке формы, попробуйте ещё раз')
          }
      });
  }
    
});
$('#popup-submit').click(() => {
  let name = $('#popup-name')
  let number = $('#popup-number')

  let hasError = false;
  $('.error-input').hide();
  if (!name.val()) {
    name.next().show();
    name.css('border-color', '#c30909')
    hasError = true;
  } else {
    name.css('border-color', '#ffffff');
  }
  if (!number.val()) {
      number.next().show();
      number.css('border-color', '#c30909')
      hasError = true;
  } else {
    number.css('border-color', '#ffffff');
  }

  if (!hasError) {
      $.ajax({
          method: "POST",
          url: "https://testologia.ru/checkout",
          data: { name: name.val(), phone: number.val()}
      })
      .done(function( msg ) {
          console.log( msg );

          if ((msg.success == 1) ) {
              $('.popup-text').remove();
              $('.popup-input').remove();
              $('.popup-button').remove();
              $('.popup-checbox').remove();
              $('.popup-ready').css('display', 'flex');
          } else {
              alert('Возникла ошибка при отправке формы, попробуйте ещё раз')
          }
      });
  }
    
});


$('#openPopup').click (() => {
  $('.popup').css('display', 'flex');
});
$('#popup-close').click (() => {
  $('.popup').css('display', 'none');
});

$(function(){
  $("#number").mask("+7(999) 999-99-99");
});