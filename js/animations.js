//
// ANIMATIONS
// --------------------------------------------------

$(document).ready(function(){
    // Go Top Function
    $(".godown").click(function(){
      $('body').animate({scrollTop: $('#works').position().top}, 800);
    });
    // Go Top ENDS

    // Go Top Function
    $(".gotop").click(function(){
      $('body').animate({scrollTop: 10}, 800);
    });
    // Navbar Function
    $("#nav,#logo-block").click(function(){
      $('#nav').toggleClass('open');
      $('#nav').toggle('slide');
    });
    // Go Top ENDS

    //LOGO Animation Begins
    setTimeout(function(){

      $('.logo').addClass('animation-target-forth');
     
    }, 1000);

    setTimeout(function(){

      $('.logo').removeClass('animation-target-forth');
      $('.logo').addClass('animation-target-back');
     
    }, 2000);
    
    setTimeout(function(){

      $('.logo-block').addClass('animation-target-forth');
     
    }, 2800);

    //LOGO Animation Ends
});