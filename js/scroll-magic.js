//
// SCROLL MAGIC
// --------------------------------------------------

$(document).ready(function(){
    // Init ScrollMagic Controller
    var controller = new ScrollMagic.Controller();
    var animationLeft = {"opacity": 1, 'left':0};
    var animationRight = {"opacity": 1, 'right':0};

    var timeline01 = new TimelineLite()
      .add(TweenMax.to('.wrap-content', 0.5, {
        bottom: -300,
        opacity: 1,
      }))
      .add(TweenMax.to('.wrap', 0.7, {
        left: '-10%',
        opacity: 1,
      }));
    
    // Create the Scene and trigger when visible
    var scene = new ScrollMagic.Scene({triggerElement: '#brand-fluid', offset: 10})
      .setTween(timeline01)
      .addTo(controller)
      .addIndicators();

    var timeline02 = new TimelineLite()
      .add(TweenMax.to('#visit-web', 0.1, {
        opacity: 1,
      }))
      .add(TweenMax.to('#visit-web', 0.2, {
        right: '50%',
        left: '0%'
      }))
      .add(TweenMax.to('#visit-web', 0.2, {
        scale: 1.1,
        fontSize: 13,
        delay: 0.2,
      }))
      .add(TweenMax.to('#share-on', 0.4, {
        left: '10%',
        opacity: 1,
        delay: 0.4,
      }));
    
    // Create the Scene and trigger when visible
    var scene = new ScrollMagic.Scene({triggerElement: '#share', offset: '-150'})
      .setTween(timeline02)
      .addTo(controller)
      .addIndicators();

    var timeline03 = new TimelineLite()
      .add(TweenMax.to('#sheet-01', 0.7, 
        animationLeft
      ))
    
    // Create the Scene and trigger when visible
    var scene = new ScrollMagic.Scene({triggerElement: '#sheets-01', offset: 10})
      .setTween(timeline03)
      .addTo(controller)
      .addIndicators();

    var timeline03 = new TimelineLite()
      .add(TweenMax.to('#sheet-02', 0.7, 
        animationRight
      ))
    
    // Create the Scene and trigger when visible
    var scene = new ScrollMagic.Scene({triggerElement: '#sheets-01', offset: 10})
      .setTween(timeline03)
      .addTo(controller)
      .addIndicators();

    var timeline03 = new TimelineLite()
      .add(TweenMax.to('#sheet-03', 0.7, 
        animationLeft
      ))
    
    // Create the Scene and trigger when visible
    var scene = new ScrollMagic.Scene({triggerElement: '#sheets-02', offset: 10})
      .setTween(timeline03)
      .addTo(controller)
      .addIndicators();

    var timeline03 = new TimelineLite()
      .add(TweenMax.to('#sheet-04', 0.7, 
        animationRight
      ))
    
    // Create the Scene and trigger when visible
    var scene = new ScrollMagic.Scene({triggerElement: '#sheets-02', offset: 10})
      .setTween(timeline03)
      .addTo(controller)
      .addIndicators();

    // var scene = new ScrollMagic.Scene({triggerElement: "#sheets-01", duration: 2})
    //         .setTween("#sheet-01", animationLeft)
    //         .addIndicators() // add indicators (requires plugin)
    //         .addTo(controller);

    // build scene
    // var scene = new ScrollMagic.Scene({triggerElement: "#flat", duration: $("#flat-img").height()})
    //         // trigger a velocity opaticy animation
    //         .setVelocity("#flat-img", {opacity: 1}, {duration: 1000})
    //         .addIndicators() // add indicators (requires plugin)
    //         .addTo(controller);

    var animationLeft = {"opacity": 1, 'left':0};

    var scene = new ScrollMagic.Scene({triggerElement: "#container-fluid", duration: 1000})
            .setTween(".flat-img", {opacity: 1, left: 0, right: 0})
            .addIndicators() // add indicators (requires plugin)
            .addTo(controller);

    var scene = new ScrollMagic.Scene({triggerElement: "#sheets-03", duration: 2})
            .setTween("#sheet-05", animationLeft)
            .addIndicators() // add indicators (requires plugin)
            .addTo(controller);

    var scene = new ScrollMagic.Scene({triggerElement: "#sheets-03", duration: 2})
            .setTween("#sheet-06", {"opacity": 1, 'right':0})
            .addIndicators() // add indicators (requires plugin)
            .addTo(controller);

    var scene = new ScrollMagic.Scene({triggerElement: "#brand", duration: 2})
            .setTween("#brand-01", animationLeft)
            .addIndicators() // add indicators (requires plugin)
            .addTo(controller);

    var scene = new ScrollMagic.Scene({triggerElement: "#brand", duration: 2})
            .setTween("#brand-02", {"opacity": 1, 'right':0})
            .addIndicators() // add indicators (requires plugin)
            .addTo(controller);
});