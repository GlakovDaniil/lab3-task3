export function createButton() {
  const button = document.createElement('button');
  button.textContent = 'Удали меня';

  button.addEventListener('click', function () {
    button.remove();
  });

  document.body.append(button);
}

export function createArrList(arr) {
  const ul = document.createElement('ul');

  arr.forEach(function (item) {
    const li = document.createElement('li');
    li.textContent = item;

    li.addEventListener('mouseover', function () {
      li.setAttribute('title', li.textContent);
    });

    ul.append(li);
  });

  document.body.append(ul);
}

export function createLink() {
  const link = document.createElement('a');
  link.href = 'https://tensor.ru/';
  link.textContent = 'tensor';

  let isClicked = false;

  link.addEventListener('click', function (event) {
    if (!isClicked) {
      event.preventDefault();
      link.textContent = `${link.textContent} ${link.getAttribute('href')}`;
      isClicked = true;
    }
  });

  document.body.append(link);
}

export function createList() {
  const ul = document.createElement('ul');
  const button = document.createElement('button');
  button.textContent = 'Добавить пункт';

  function addItem() {
    const li = document.createElement('li');
    li.textContent = 'Пункт';

    li.addEventListener('click', function () {
      li.textContent += '!';
    });

    ul.append(li);
  }

  addItem();

  button.addEventListener('click', function () {
    addItem();
  });

  document.body.append(ul, button);
}

