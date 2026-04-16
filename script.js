$(document).ready(function(){
 
    $("#button").hover(function(){
        $(".container1").toggleClass("color");
    });
});
$(document).ready(function(){
    
    
    $('img').click (function() {
        if ( $(this).position().left > 100 ) {
            $(this).animate( { left: "-=100px" }, 'fast' );
        } else {
            $(this).animate( { left: "+=100px" }, 'fast' );
        }
    });
    
    
});$('button').click(function() {
  $('p').toggle();
});

$(window).scroll(function() {
   alert('ur mom');
});

var state = 'off';

$('button').click(function(){
    
    if(state == 'off'){
      // turn on the lights
      $('body').css('background','white');
      state = 'on';
    }
    
    else {
      // turn off the lights
      $('body').css('background','black');
      state = 'off';
    }    
    
});