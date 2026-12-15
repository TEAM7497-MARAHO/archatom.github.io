
$.js = function (el) {
  return $('[data-js=' + el + ']')
};

function carousel() {
  var $carousel = $.js('timeline-carousel');
  $carousel.slick({
    infinite: false,
    arrows: false,
    dots: true,
    autoplay: false,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 2,
    responsive: [
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }]
  });

  var isWheelLocked = false;
  $carousel.on('wheel', function (e) {
    var ev = e.originalEvent;
    var delta = Math.abs(ev.deltaX) > Math.abs(ev.deltaY) ? ev.deltaX : ev.deltaY;
    if (delta === 0) return;

    var slick = $carousel.slick('getSlick');
    var current = slick.currentSlide;
    var maxSlide = slick.slideCount - slick.options.slidesToShow;

    if (delta > 0 && current < maxSlide) {
      e.preventDefault();
      if (!isWheelLocked) {
        isWheelLocked = true;
        $carousel.slick('slickNext');
        setTimeout(function () { isWheelLocked = false; }, 350);
      }
    } else if (delta < 0 && current > 0) {
      e.preventDefault();
      if (!isWheelLocked) {
        isWheelLocked = true;
        $carousel.slick('slickPrev');
        setTimeout(function () { isWheelLocked = false; }, 350);
      }
    }
  });
}

carousel();