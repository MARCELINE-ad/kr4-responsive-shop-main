
'use strict';

const applicationForm = document.querySelector('.order-form');

if (applicationForm) {
  const nameInput = applicationForm.querySelector('#order-name');
  const emailInput = applicationForm.querySelector('#order-email');
  const phoneInput = applicationForm.querySelector('#order-phone');
  const topicInput = applicationForm.querySelector('#order-topic');
  const agreementInput = applicationForm.querySelector('#order-agreement');
  const formMessage = document.querySelector('#form-message');
  const selectedProductMessage = document.querySelector(
    '#selected-product-message'
  );

  // Учебный проект: отправку на сервер пока не выполняем.
  applicationForm.noValidate = true;

  try {
    const selectedProduct = localStorage.getItem(
      'kr4-selected-product'
    );

    if (selectedProduct && selectedProductMessage) {
      selectedProductMessage.textContent =
        `Выбранный товар: ${selectedProduct}`;

      if (topicInput) {
        topicInput.value = 'product';
      }
    }
  } catch (error) {
    console.warn('Не удалось прочитать localStorage:', error);
  }

  function showFormMessage(message, isError) {
    formMessage.textContent = message;
    formMessage.classList.toggle('form-error', isError);
    formMessage.classList.toggle('form-success', !isError);
  }

  applicationForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const topic = topicInput.value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = phone.replace(/\D/g, '');

    applicationForm.querySelectorAll(
      '[aria-invalid]'
    ).forEach((element) => {
      element.removeAttribute('aria-invalid');
    });

    let invalidInput = null;
    let errorMessage = '';

    if (name.length < 2) {
      errorMessage = 'Введите имя минимум из 2 символов.';
      invalidInput = nameInput;
    } else if (!emailPattern.test(email)) {
      errorMessage = 'Введите корректный e-mail.';
      invalidInput = emailInput;
    } else if (phoneDigits.length < 10 ||
               phoneDigits.length > 11) {
      errorMessage = 'Введите корректный номер телефона.';
      invalidInput = phoneInput;
    } else if (topic === '') {
      errorMessage = 'Выберите тему заявки.';
      invalidInput = topicInput;
    } else if (!agreementInput.checked) {
      errorMessage = 'Необходимо согласие на обработку данных.';
      invalidInput = agreementInput;
    }

    if (errorMessage) {
      invalidInput.setAttribute('aria-invalid', 'true');
      showFormMessage(errorMessage, true);
      invalidInput.focus();
      return;
    }

    showFormMessage('Заявка успешно проверена!', false);

    const application = {
      name,
      email,
      phone,
      topic
    };

    console.log('Данные заявки прошли проверку:', application);

    applicationForm.reset();

    try {
      localStorage.removeItem('kr4-selected-product');
    } catch (error) {
      console.warn('localStorage недоступен:', error);
    }

    if (selectedProductMessage) {
      selectedProductMessage.textContent = '';
    }
  });
}
