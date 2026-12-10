(function ($, Drupal) {
  Drupal.behaviors.theme = {
    attach: function (context, settings) {
      if ($("body").hasClass("path-taxonomy")) {
        $(".container").removeClass("container");
      }
      if ($("body").hasClass("page-node-type-realizzazioni")) {
        $(".container").removeClass("container");
      }

        $('a[href="#"]').on('click', function (e) {
          e.preventDefault();
          $(this).closest('li').find('> .sub-menu').toggleClass('submenu-open');
        });

      document.querySelectorAll('.riquadroservizio').forEach(riquadro => {
        riquadro.addEventListener('mouseenter', () => {
          const img = riquadro.querySelector('.servizio-img1');
          if (img) {
            img.src = "../../../../sites/default/files/dd0%201%281%29.png";
          }
        });

        riquadro.addEventListener('mouseleave', () => {
          const img = riquadro.querySelector('.servizio-img1');
          if (img) {
            img.src = "../../../../sites/default/files/dd0%201.png";
          }
        });
      });
      document.querySelectorAll('.riquadroservizio').forEach(riquadro => {
        riquadro.addEventListener('mouseenter', () => {
          const img = riquadro.querySelector('.servizio-img2');
          if (img) {
            img.src = "../../../../sites/default/files/cc0%201%281%29.png";
          }
        });

        riquadro.addEventListener('mouseleave', () => {
          const img = riquadro.querySelector('.servizio-img2');
          if (img) {
            img.src = "../../../../sites/default/files/cc0%201.png";
          }
        });
      });
      document.querySelectorAll('.riquadroservizio').forEach(riquadro => {
        riquadro.addEventListener('mouseenter', () => {
          const img = riquadro.querySelector('.servizio-img3');
          if (img) {
            img.src = "../../../../sites/default/files/x0%201%281%29.png";
          }
        });

        riquadro.addEventListener('mouseleave', () => {
          const img = riquadro.querySelector('.servizio-img3');
          if (img) {
            img.src = "../../../../sites/default/files/x0%201.png";
          }
        });
      });
      document.querySelectorAll('.riquadroservizio').forEach(riquadro => {
        riquadro.addEventListener('mouseenter', () => {
          const img = riquadro.querySelector('.servizio-img4');
          if (img) {
            img.src = "../../../../sites/default/files/ACQUA0%201%281%29.png";
          }
        });

        riquadro.addEventListener('mouseleave', () => {
          const img = riquadro.querySelector('.servizio-img4');
          if (img) {
            img.src = "../../../../sites/default/files/ACQUA0%201.png";
          }
        });
      });
      document.querySelectorAll('.riquadroservizio').forEach(riquadro => {
        riquadro.addEventListener('mouseenter', () => {
          const img = riquadro.querySelector('.servizio-img5');
          if (img) {
            img.src = "../../../../sites/default/files/ccx0%201%281%29.png";
          }
        });

        riquadro.addEventListener('mouseleave', () => {
          const img = riquadro.querySelector('.servizio-img5');
          if (img) {
            img.src = "../../../../sites/default/files/ccx0%201.png";
          }
        });
      });
      document.querySelectorAll('.riquadroservizio').forEach(riquadro => {
        riquadro.addEventListener('mouseenter', () => {
          const img = riquadro.querySelector('.servizio-img6');
          if (img) {
            img.src = "../../../../sites/default/files/Risorsa%2040%201%281%29.png";
          }
        });

        riquadro.addEventListener('mouseleave', () => {
          const img = riquadro.querySelector('.servizio-img6');
          if (img) {
            img.src = "../../../../sites/default/files/Risorsa%2040%201.png";
          }
        });
      });

      $('body', context).once("theme").each(() => {

        $(window).on('load', () => {
          $("#preloader").animate({
            opacity: 0,
          }, 1000, function () {
            $('body').removeClass('loading');
          });
        });

        $('.main-menu .has-submenu').on('mouseover', function () {
          openMenu = 1;
          var submenu = $(this).find('.sub-menu');
          submenu.animateMenu('fadeInUp', function () {
            openMenu = 0;
          });
        });

        $('.main-menu .has-submenu').on('mouseleave', function () {
          var submenu = $(this).find('.sub-menu');
          submenu.removeClass('fadeInUp');
          submenu.animateMenu('fadeOutDown', function () {
            submenu.removeClass('animated fadeOutDown');
          });
        });

        $('.toggle-sidenav').on('click', function (e) {
          if ($('.fway-offcanvas-mobile').hasClass('show-view')) {
            $(this).removeClass('show-view');
            $('.fway-offcanvas-mobile').removeClass('show-view');
          } else {
            $(this).addClass('show-view');
            $('.fway-offcanvas-mobile').addClass('show-view');
          }
          e.stopPropagation();
        })

        $('.close-offcanvas').on('click', function (e) {
          $('.fway-offcanvas-mobile').removeClass('show-view');
          $('#menu-bar').removeClass('show-view');
        });

        $('.fway-navigation a').on('click', '.nav-plus', function () {
          if ($(this).hasClass('nav-minus') == false) {
            $(this).parent('a').parent('li').find('> ul').slideDown();
            $(this).addClass('nav-minus');
          } else {
            $(this).parent('a').parent('li').find('> ul').slideUp();
            $(this).removeClass('nav-minus');
          }
          return false;
        });

        $('.sidenav').slimScroll({
          height: '100%',
          width: '100%',
          railVisible: false,
          alwaysVisible: false,
          size: '0'
        });


        $('.toggle-mobile').on('click', function () {
          if ($('.mobile-menu-container').hasClass('opened')) {
            $('.mobile-menu-container').removeClass('opened');
          }
          else {
            $('.mobile-menu-container').addClass('opened');
          }
        });

        $('.mobile-menu-close').on('click', function () {
          $('.mobile-menu-container').removeClass('opened');
        });

        $('.mobile-menu-close').on('click', function () {
          $('.mobile-menu-container').removeClass('opened');
        });

        $('.icaret').on('click', function (e) {
          e.preventDefault();
          $(this).parent().parent().find('.sub-menu').toggleClass('submenu-open');
        });

        /* COLORBOX */
        if ($.fn.colorbox) {
          $('.colorbox').colorbox({ maxWidth: '95%', maxHeight: '95%' });
        }

        /* MASONRY */
        $('.masonry-grid').each(function () {
          // init Masonry
          var $grid = $(this).masonry({
            itemSelector: $(this).data('item') ? $(this).data('item') : '.grid-item',
            percentPosition: true,
            columnWidth: $(this).data('column_width') ? $(this).data('column_width') : '.grid-sizer',
            initLayout: false,
            gutter: $(this).data('gutter') ? $(this).data('gutter') : 0
          });

          // layout Masonry after each image loads
          $grid.imagesLoaded().progress(function () {
            $grid.masonry();
          });
        });
      });

    }
  };


})(jQuery, Drupal);
