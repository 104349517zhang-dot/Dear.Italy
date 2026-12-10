/* Exhibition interactions use jQuery; the homepage needs no script. */
$(function () {
  var lastTrigger;
  var $lightbox = $('.lightbox');

  $('.theme-button').on('click', function () {
    var theme = $(this).data('filter');
    $('.theme-button').removeClass('selected').attr('aria-pressed', 'false');
    $(this).addClass('selected').attr('aria-pressed', 'true');
    $('.exhibition-section').each(function () {
      $(this).prop('hidden', theme !== 'all' && $(this).data('theme') !== theme);
    });
    $('.filter-status').text(theme === 'all' ? 'Showing all themes.' : 'Showing ' + $(this).text() + '.');
  });

  $('.image-trigger').on('click', function () {
    lastTrigger = $(this);
    var $image = $(this).find('img');
    $lightbox.find('img').attr({ src: $image.attr('src'), alt: $image.attr('alt') });
    $lightbox.find('figcaption').text($(this).data('caption'));
    $lightbox.prop('hidden', false);
    $('body').css('overflow', 'hidden');
    $('.lightbox-close').trigger('focus');
  });

  function closeLightbox() {
    if ($lightbox.prop('hidden')) return;
    $lightbox.prop('hidden', true);
    $('body').css('overflow', '');
    if (lastTrigger) lastTrigger.trigger('focus');
  }
  $('.lightbox-close').on('click', closeLightbox);
  $lightbox.on('click', function (event) {
    if (!$(event.target).is('.lightbox img')) closeLightbox();
  });
  $(document).on('keydown', function (event) {
    if (event.key === 'Escape') closeLightbox();
    // Keep keyboard focus inside the open dialog. It has one focusable control.
    if (event.key === 'Tab' && !$lightbox.prop('hidden')) {
      event.preventDefault();
      $('.lightbox-close').trigger('focus');
    }
  });
});
