(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);
    
    
    // Initiate the wowjs
    new WOW().init();
    

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.nav-bar').addClass('sticky-top shadow-sm').css('top', '0px');
        } else {
            $('.nav-bar').removeClass('sticky-top shadow-sm').css('top', '-100px');
        }
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        animateOut: 'fadeOut',
        items: 1,
        margin: 0,
        stagePadding: 0,
        autoplay: true,
        smartSpeed: 500,
        dots: true,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 5,
        time: 2000
    });


   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


})(jQuery);


function copyH2Text() {
    // 1. تحديد العنصر والحصول على النص بداخله
    const h2Element = document.getElementById("textToCopy");
    const text = h2Element.innerText; // أو textContent
  
    // 2. استخدام الطريقة الحديثة للنسخ
    navigator.clipboard.writeText(text).then(() => {
      
      // 3. تغيير شكل الزر للتأكيد (اختياري)
      const btn = document.getElementById("copyBtn");
      const originalText = btn.innerHTML;
      
      btn.innerHTML = "✅ تم النسخ!";
      btn.style.backgroundColor = "#28a745"; // تغيير اللون للأخضر
      
      // إعادة الزر لحالته الطبيعية بعد ثانيتين
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.backgroundColor = ""; // يعود للون الأصلي في CSS
      }, 2000);
  
    }).catch(err => {
      // في حالة فشل الطريقة الحديثة (نادر جداً)
      console.error("فشل النسخ: ", err);
      alert("حدث خطأ أثناء النسخ.");
    });
  }