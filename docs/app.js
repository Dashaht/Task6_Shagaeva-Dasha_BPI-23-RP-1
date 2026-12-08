// app.js — логика безопасной доски комментариев
// Безопасность: Весь пользовательский текст выводится через textContent!

// Ссылки на элементы страницы
const form = document.getElementById("commentForm");
const nameInput = document.getElementById("nameInput");
const commentInput = document.getElementById("commentInput");
const errorMessage = document.getElementById("errorMessage");
const commentsList = document.getElementById("commentsList");
const totalCount = document.getElementById("totalCount");

// Массив для хранения комментариев (сохранять после перезагрузки не нужно)
let comments = [];

// Отрисовка списка комментариев
function renderComments() {
  // Очищаем список (безопасный способ, не используем innerHTML)
  commentsList.replaceChildren();

  // Используем DocumentFragment для оптимизации (согласно лекции)
  const fragment = document.createDocumentFragment();

  comments.forEach((comment, index) => {
    // Создаем карточку комментария (li)
    const li = document.createElement("li");
    li.className = "comment-item";

    // Верхняя часть: автор и порядковый номер
    const header = document.createElement("div");
    header.className = "comment-header";

    const authorSpan = document.createElement("span");
    authorSpan.className = "comment-author";
    // Безопасно: textContent выводит имя как текст, не как HTML!
    authorSpan.textContent = comment.name;

    const indexSpan = document.createElement("span");
    indexSpan.className = "comment-index";
    indexSpan.textContent = "№" + (index + 1); // Порядковый номер

    header.append(authorSpan, indexSpan);

    // Текст комментария
    const textParagraph = document.createElement("p");
    textParagraph.className = "comment-text";
    // Безопасно: textContent выводит текст как есть, даже если там <b>Тест</b>
    textParagraph.textContent = comment.text;

    // Кнопка удаления
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Удалить";
    // При клике удаляем комментарий по его id
    deleteBtn.addEventListener("click", () => deleteComment(comment.id));

    // Собираем карточку
    li.append(header, textParagraph, deleteBtn);
    fragment.appendChild(li);
  });

  // Вставляем все в список одним действием
  commentsList.appendChild(fragment);

  // Обновляем счетчик
  totalCount.textContent = comments.length;
}

// Удаление комментария
function deleteComment(id) {
  // Оставляем только те комментарии, чей id не совпадает с удаляемым
  comments = comments.filter((comment) => comment.id !== id);
  renderComments();
}

// Обработчик отправки формы
form.addEventListener("submit", (event) => {
  // Отменяем перезагрузку страницы (согласно требованию 7)
  event.preventDefault();

  // Убираем пробелы по краям
  const name = nameInput.value.trim();
  const text = commentInput.value.trim();

  // Очищаем старое сообщение об ошибке
  errorMessage.textContent = "";

  // Валидация
  if (name.length < 2 || name.length > 30) {
    errorMessage.textContent = "Имя должно быть от 2 до 30 символов.";
    return; // Прерываем выполнение, ничего не добавляем
  }

  if (text.length < 1 || text.length > 200) {
    errorMessage.textContent = "Комментарий должен быть от 1 до 200 символов.";
    return;
  }

  // Добавление комментариев
  // Если дошли сюда — валидация пройдена
  comments.push({
    id: Date.now(), // Уникальный идентификатор для удаления
    name: name,
    text: text
  });

  // Очищаем поля формы при успешной отправке
  nameInput.value = "";
  commentInput.value = "";

  // Перерисовываем список
  renderComments();
});