const root = $('icetabs107')

if (root) {
  const slider = new IceSlideShow(
    root.getElement('.ice-main-wapper'),
    root.getElement('.ice-navigator-outer .ice-navigator'),
    root.getElement('.ice-navigator-outer'),
    {
      fxObject: {
        transition: Fx.Transitions.Sine.easeOut,
        duration: 700,
      },
      mainItemSelector: 'div.ice-main-item',
      interval: 10000,
      direction: 'hrright',
      navItemHeight: 100,
      navItemWidth: 290,
      navItemsDisplay: 3,
      navPos: '0',
    },
  )

  slider.registerButtonsControl('click', {
    next: root.getElement('.ice-next'),
    previous: root.getElement('.ice-previous'),
  })
  slider.start(1, root.getElement('.preload'))
}
