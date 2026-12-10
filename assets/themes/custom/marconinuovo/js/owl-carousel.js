(function ($, Drupal) {
  Drupal.behaviors.owl_carousel = {
    attach: function (context, settings) {

      $('body', context).once("owl_carousel").each(() => {

        $('.owl-carousel').each(function(){
          console.log('asdasd')
            var items = $(this).data('items') ? $(this).data('items') : 5;
            var items_lg = $(this).data('items_lg') ? $(this).data('items_lg') : 4;
            var items_md = $(this).data('items_md') ? $(this).data('items_md') : 3;
            var items_sm = $(this).data('items_sm') ? $(this).data('items_sm') : 2;
            var items_xs = $(this).data('items_xs') ? $(this).data('items_xs') : 1;
            var stage_padding = $(this).data('stage_padding') ? $(this).data('stage_padding') : 0;
            var margin = $(this).data('margin') ? $(this).data('margin') : 0;
            var loop = $(this).data('loop');
            var speed = $(this).data('speed');
            var auto_play = $(this).data('auto_play');
            var auto_play_speed = $(this).data('auto_play_speed') ? $(this).data('auto_play_speed') : speed;
            var auto_play_timeout = $(this).data('auto_play_timeout') ? $(this).data('auto_play_timeout') : speed;
            var auto_play_hover = $(this).data('auto_play_hover');
            var navigation = $(this).data('navigation') ? $(this).data('navigation') : false;
            var rewind_nav = $(this).data('rewind_nav') ? $(this).data('rewind_nav') : true;
            var pagination = $(this).data('pagination') ? $(this).data('pagination') : false;
            var mouse_drag = $(this).data('mouse_drag') ? $(this).data('mouse_drag') : false;
            var touch_drag = $(this).data('touch_drag') ? $(this).data('touch_drag') : false;
            var animate_in = $(this).data('animate_in') ? $(this).data('animate_in') : 'fadeIn';
            var animate_out = $(this).data('animate_out') ? $(this).data('animate_out') : 'fadeOut';
            var owl_nav_prev = $(this).data('owl_nav_prev') ? $(this).data('owl_nav_prev') : '<i class="fa fa-angle-left"></i>';
            var owl_nav_next = $(this).data('owl_nav_next') ? $(this).data('owl_nav_next') : '<i class="fa fa-angle-right"></i>';
            var lazyLoad = $(this).data('lazy_load') ? $(this).data('lazy_load') : true;
            var center = $(this).data('center') ? $(this).data('center') : false;
            var $owlcarousel = $(this).owlCarousel({
                nav: navigation,
                autoplay: auto_play,
                autoplayTimeout: auto_play_timeout,
                autoplayHoverPause: auto_play_hover,
                navText: [ owl_nav_prev, owl_nav_next ],
                autoHeight: false,
                dots: pagination,
                rewind: rewind_nav,
                smartSpeed: speed,
                mouseDrag: mouse_drag,
                touchDrag: touch_drag,
                animateOut: animate_out,
                animateIn: animate_in,
                loop: loop,
                callbacks: true,
                margin: margin,
                stagePadding: stage_padding,
                lazyLoad: lazyLoad,
                center: center,
                responsive : {
                    0 : {
                      items: items_xs,
                      nav: false
                    },
                    640 : {
                      items : items_xs
                    },
                    768 : {
                      items : items_sm
                    },
                    992: {
                      items : items_md
                    },
                    1200: {
                      items: items_lg
                    },
                    1400: {
                      items: items
                    }
                }
            });

       });

      });

    }
  };


})(jQuery, Drupal);
