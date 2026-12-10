(function ($, Drupal) {
  Drupal.behaviors.masonry = {
    attach: function (context, settings) {

      $('body', context).once("owl_carousel").each(() => {

        /* MASONRY */
        $('.masonry-grid', context).once().each(function(){
          // init Masonry
          //
          if($(this).hasClass('custom-masonry')) {
            var $grid = $(this).masonry($(this).data('masonry_config'));
          } else {
            var $grid = $(this).masonry({
              itemSelector: '.grid-item',
              percentPosition: true,
              columnWidth: '.grid-sizer',
              initLayout: false,
              gutter: $(this).data('gutter') ? $(this).data('gutter') : 0
            });
          }

          // layout Masonry after each image loads
          $grid.imagesLoaded().progress( function() {
            $grid.masonry();
          });
        });

      });

    }
  };


})(jQuery, Drupal);
