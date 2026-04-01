$(document).ready(function(){
    $('.que-title').click(function(){
        $(this).next('.que-ans').slideToggle();

        $('.que-ans').not($(this).next('.que-ans')).slideUp();
    })
})
