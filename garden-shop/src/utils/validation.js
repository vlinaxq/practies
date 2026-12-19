// Правила проверки полей для react-hook-form
export const nameRules = {
  required: 'Введите имя',
  minLength: { value: 2, message: 'Имя слишком короткое' },
  maxLength: { value: 50, message: 'Имя слишком длинное' },
};

export const phoneRules = {
  required: 'Введите номер телефона',
  validate: (value) => {
    const digits = value.replace(/\D/g, '');
    if (!/^\+?[\d\s()-]+$/.test(value)) return 'Допустимы только цифры, пробелы, скобки, + и -';
    return (digits.length >= 10 && digits.length <= 15) || 'Введите корректный номер телефона';
  },
};

export const emailRules = {
  required: 'Введите email',
  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Введите корректный email' },
};
