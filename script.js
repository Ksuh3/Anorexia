document.getElementById('anorexia-form').addEventListener('submit', function(event) {
  event.preventDefault();

  const q1 = document.querySelector('input[name="q1"]:checked').value;
  const q2 = document.querySelector('input[name="q2"]:checked').value;
  const resultP = document.getElementById('result');

  if (q1 === 'no' && q2 === 'no') {
    resultP.textContent = 'Переходите к разделу “Нервная булимия и приступообразное переедание по МКБ-11”.';
    resultP.classList.remove('hidden');
  } else {
    // Открываем новое окно с next.html и скрываем сообщение
    window.open('index1.html', '_blank');
    resultP.classList.add('hidden');
  }
});


