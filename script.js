$(document).ready(function() {
    $('#btnSimpan').on('click', function() {

        let newNama = $('#inputNama').val();
        let newEmail = $('#inputEmail').val();
        let newNIM = $('#inputNIM').val();

        $('<p></p>').text(newNama).addClass('nama').appendTo('#result');
        $('<p></p>').text(newEmail).addClass('email').appendTo('#result');
        $('<p></p>').text(newNIM).addClass('nim').appendTo('#result');
    });
});