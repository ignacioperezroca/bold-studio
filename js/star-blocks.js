//
// STAR BLOCKS
// --------------------------------------------------

$(document).ready(function(){  

  var stars = 20;

  for(i=0;i<stars;i++){

    var starBlock = document.createElement('div');

    starBlock.setAttribute('class','star-block star-s1 star-p1 anm-star');

    $('.radius-determation').append(starBlock);

    $(".star-block").each(function(i,obj){ 
      var maximum = 10000;
      var minimum = 1000;
      var interval = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;


      setInterval(function(){
        $(obj).animate({
            left: $('.radius-determation').width()*Math.random(), 
            top: $('.radius-determation').height()*Math.random(), 
            opacity: Math.random()},
          interval)},
        interval);
    });

  }

});