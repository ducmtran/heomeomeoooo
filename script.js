document.addEventListener('DOMContentLoaded', function() {
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const envelopeWrapper = document.querySelector('.envelope-wrapper');
    let revealed = false;

    envelope.addEventListener('click', function() {
        if (!revealed) {
            revealed = true;
            envelopeWrapper.classList.add('hidden');
            letter.classList.add('visible');
        }
    });

    // Allow letter click to close and show envelope again
    letter.addEventListener('click', function(e) {
        if (e.target === letter) {
            revealed = false;
            envelopeWrapper.classList.remove('hidden');
            letter.classList.remove('visible');
        }
    });
});
