console.log("load js");


$('form').on('submit', function() {
    const isChecked = $('input[name="modeChecker"]').prop('checked');
    
    $(this).append($('<input>', {
        type: 'hidden',
        name: 'modeChecker',
        value: isChecked ? 'on' : 'off'
    }));
});