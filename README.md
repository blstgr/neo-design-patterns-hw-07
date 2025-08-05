# neo-design-patterns-hw-07
Цей проєкт демонструє використання структурних патернів Composite та Bridge для генерації документації у різних форматах: Markdown, HTML та plain text.

## Функціональність
- Composite — дозволяє будувати дерево документів, де `Section` є вузлом, що містить інші елементи (`Paragraph`, `List`, або інші `Section`).
- Bridge — інтерфейс `DocRenderer` абстрагує спосіб виводу документа, дозволяючи легко змінювати формат (HTML, Markdown, plain).

## Структура проєкту
```text
src/
├── interfaces/          # Інтерфейси
│   ├── DocNode.ts       # Базовий інтерфейс для елементів документа
│   └── DocRenderer.ts   # Інтерфейс для рендерерів
├── renderers/           # Реалізації форматів
│   ├── BaseRenderer.ts
│   ├── HTMLRenderer.ts
│   ├── MarkdownRenderer.ts
│   └── PlainTextRenderer.ts
├── nodes/               # Елементи документа
│   ├── List.ts
│   ├── Paragraph.ts
│   └── Section.ts
├── factories/
│   └── RendererFactory.ts
└── main.ts              # Точка входу
```

## Запуск 
```bash
npx ts-node src/main.ts <format> [output]
```
- `<format>` — один із: markdown, html, plain
- `[output]` — (необов’язково) шлях до файлу. Якщо не вказано — результат буде виведено в консоль.



## Вивід у консолі
```text
# Структурні патерни

## Основні патерни

Розглянемо два важливих структурних патерни.

## Composite

Дозволяє створювати деревоподібні структури об'єктів.

- Спрощує структуру
- Гнучкий код
- Легка підтримка

## Bridge

Розділяє абстракцію та реалізацію.

- Незалежні зміни
- Краща масштабованість
```

## Вимоги
- Node.js
- TypeScript
- ts-node

## Встановлення залежностей
```bash
npm install
```

