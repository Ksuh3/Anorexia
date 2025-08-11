document.getElementById('next-form').addEventListener('submit', function(event) {
  event.preventDefault();

  // Можно здесь обработать введённые данные, например, собрать и отправить на сервер
  alert('Ответы сохранены.');

  // Для примера: очистить форму
  this.reset();
});

