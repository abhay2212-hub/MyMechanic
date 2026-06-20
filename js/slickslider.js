$(document).ready(function(){
    $(".customer-logos").slick({
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1500,
        arrows: false,
        dots: false,
        pauseOnHover: false,
        responsive: [{
            breakpoint: 768,
            settings: {
                slidesToShow: 4
            }
        }, {
            breakpoint: 520,
            settings: {
                slidesToShow: 2
            }
        }]
    });

    $(".news-slider").slick({
             dots: false,
             infinite: true,
             slidesToShow: 2,
             slidesToScroll: 1,
             autoplay: true,
             arrows: false,
             pauseOnHover: false,
             autoplaySpeed: 1900,
              responsive: [{
                  breakpoint: 768,
                  settings: {
                      slidesToShow: 2
                  }
              },{
                  breakpoint: 520,
                  settings: {
                      slidesToShow: 1
                  }
              }]
      });

      $(".bodyshop-slider").slick({
        dots: false,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        arrows: false,
        pauseOnHover: false,
        autoplaySpeed: 1900,
         responsive: [{
             breakpoint: 768,
             settings: {
                 slidesToShow: 2
             }
         },{
             breakpoint: 520,
             settings: {
                 slidesToShow: 1
             }
         }]
 });

});


