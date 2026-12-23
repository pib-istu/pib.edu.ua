const startAccordions = (jQuery: LegacyJQueryStatic) => {
  jQuery(document).ready(() => {
    jQuery('.divslide2').bind('click', function () {
      if (jQuery(this).hasClass('active')) {
        jQuery(this).removeClass('active')
        return
      }

      // Only one section of this level is open at a time
      jQuery('.divslide2.active').removeClass('active')
      jQuery(this).addClass('active')
    })

    jQuery('.divslide3').bind('click', function () {
      if (jQuery(this).hasClass('active')) {
        jQuery(this).removeClass('active')
      } else {
        jQuery(this).addClass('active')
      }
    })
  })

  jQuery('.divslide2').showHide({
    speed: 500,
    easing: '',
    changeText: 0,
  })

  jQuery('.divslide3').showHide({
    speed: 300,
    easing: '',
    changeText: 0,
  })
}

// `showHide` adds handlers to the whole document, so it must not run on other pages
if (window.jQuery && document.querySelector('.divslide2, .divslide3'))
  startAccordions(window.jQuery)
