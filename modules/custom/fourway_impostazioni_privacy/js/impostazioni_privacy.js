(function ($, Drupal, drupalSettings) {
  'use strict';

  $('.rimuovi-cookie-privacy').on('click', function() {
    Drupal.eu_cookie_compliance.withdrawAction();
  })

})(jQuery, Drupal, drupalSettings);
