const startSlider = () => {
  const root = $('icetabs92')
  if (!root) return

  const slider = new IceSlideShow(
    root.getElement('.ice-main-wapper'),
    root.getElement('.ice-navigator-outer .ice-navigator'),
    root.getElement('.ice-navigator-outer'),
    {
      fxObject: {
        transition: Fx.Transitions.Sine.easeInOut,
        duration: 700,
      },
      mainItemSelector: 'div.ice-main-item',
      interval: 8000,
      direction: 'vrup',
      navItemHeight: 74,
      navItemWidth: 322,
      navItemsDisplay: 5,
      navPos: 'right',
    },
  )
  slider.start(1, root.getElement('.preload'))
}

setTimeout(startSlider, 2_000)
