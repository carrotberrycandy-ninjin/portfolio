const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.nav');
const backToTop = document.getElementById('back-to-top');


hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
});



(function ($) {
    'use strict';

    //モーダル表示
    if ($(".js-modal-target").length > 0) {
        $(".js-modal-target").modaal();
    }
    if ($(".js-modal-button-target").length > 0) {
        var target = $(".js-modal-button-target").data('modal');
        $(".js-modal-button-target").modaal({
            content_source: target
        });
    }
})(jQuery);



// ページをスクロールしたときに表示制御
window.addEventListener("scroll", function () {
    const btn = document.getElementById("back-to-top");
    if (window.scrollY > 300) {
        btn.classList.add("show");
    } else {
        btn.classList.remove("show");
    }
});

document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('open');
    });
});


window.addEventListener('scroll', () => {
    if (window.scrollY > 300 && !nav.classList.contains('open')) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

$('#back-to-top').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 600);
});