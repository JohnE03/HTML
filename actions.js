$(document).ready(function () {
    $('.home').on('click', function (e) {
        e.preventDefault();
        $('.home').removeClass('current');
        $(this).addClass('current');
    });
});

function setActiveDot(index) {
  const dots = document.querySelectorAll('.dot');
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

$(document).ready(function () {
    $('.button').on('click', function (e) {
        e.preventDefault();
        $('.button').removeClass('clicked');
        $(this).addClass('clicked');
    });
});