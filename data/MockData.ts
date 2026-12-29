import { Message } from '../types/messages';
import { Conversation } from '../types/conversations';

export const mockMessages: Message[] = [
  {
    id: '1',
    role: 'user',
    parts: [
      {
        type: 'text',
        content: '¿Cómo filtro solo los números pares de un array?',
      },
    ],
  },
  {
    id: '2',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        content:
          'Con filter, que se queda solo con los elementos que cumplen la condición:',
      },
      {
        type: 'code',
        language: 'typescript',
        content: 'const pares = nums.filter(\n  (n) => n % 2 === 0\n);',
      },
      {
        type: 'text',
        content: 'Devuelve un array nuevo. El original no cambia.',
      },
    ],
  },
  {
    id: '3',
    role: 'user',
    parts: [{ type: 'text', content: '¿Y si quiero sumarlos?' }],
  },
  {
    id: '4',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        content:
          'Encadena un reduce después del filter. Empieza en 0 y va acumulando cada número hasta darte el total.',
      },
      {
        type: 'code',
        language: 'typescript',
        content:
          'const total = nums\n  .filter((n) => n % 2 === 0)\n  .reduce((acc, n) => acc + n, 0);',
      },
    ],
  },
  {
    id: '5',
    role: 'user',
    parts: [
      {
        type: 'text',
        content: '¿Cómo puedo tipar un array que solo acepte strings?',
      },
    ],
  },
  {
    id: '6',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        content:
          'Usa la sintaxis de corchetes con el tipo string, o la utilidad genérica Array:',
      },
      {
        type: 'code',
        language: 'typescript',
        content:
          "const nombres: string[] = ['Ana', 'Luis'];\nconst etiquetas: Array<string> = [];",
      },
      {
        type: 'text',
        content:
          'Ambas formas son equivalentes en TypeScript. La primera suele ser más concisa.',
      },
    ],
  },
  {
    id: '7',
    role: 'user',
    parts: [
      {
        type: 'text',
        content: '¿Y cómo busco si un elemento existe dentro del array?',
      },
    ],
  },
  {
    id: '8',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        content:
          'Para saber si existe usa includes, y si necesitas el elemento en sí usa find:',
      },
      {
        type: 'code',
        language: 'typescript',
        content:
          "const existe = nombres.includes('Ana');\nconst encontrado = nombres.find((n) => n.length > 3);",
      },
      {
        type: 'text',
        content:
          'includes devuelve un boolean y find devuelve el primer elemento que coincide o undefined.',
      },
    ],
  },
  {
    id: '9',
    role: 'user',
    parts: [
      {
        type: 'text',
        content: '¿Cómo transformo todos los elementos a mayúsculas?',
      },
    ],
  },
  {
    id: '10',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        content:
          'Con map creas un array nuevo aplicando una función a cada elemento:',
      },
      {
        type: 'code',
        language: 'typescript',
        content: 'const mayusculas = nombres.map((n) => n.toUpperCase());',
      },
      {
        type: 'text',
        content: 'Igual que filter, map no modifica el array original.',
      },
    ],
  },
  {
    id: '11',
    role: 'user',
    parts: [
      {
        type: 'text',
        content: '¿Cómo ordeno un array de números de menor a mayor?',
      },
    ],
  },
  {
    id: '12',
    role: 'assistant',
    parts: [
      {
        type: 'text',
        content:
          'Usa sort pasando una función de comparación numérica para evitar el orden alfabético:',
      },
      {
        type: 'code',
        language: 'typescript',
        content: 'const ordenados = [...nums].sort((a, b) => a - b);',
      },
      {
        type: 'text',
        content:
          'El spread (...nums) crea una copia porque sort sí muta el array original.',
      },
    ],
  },
];

export const mockConversations: Conversation[] = [
  {
    id: '1',
    title: 'Arrays en TypeScript',
    preview: 'Encadena un reduce después del filter.',
    time: '11:59',
  },
  {
    id: '2',
    title: 'Correo para un cliente',
    preview: 'Aquí tienes una versión más corta.',
    time: '9:20',
  },
  {
    id: '3',
    title: 'Ideas para la cena',
    preview: 'Con pollo y arroz puedes hacer un locrio.',
    time: 'Ayer',
  },
  {
    id: '4',
    title: 'Índices en MongoDB',
    preview: 'Un índice compuesto sirve para ese caso.',
    time: 'Sábado',
  },
  {
    id: '5',
    title: 'Resumen de un artículo',
    preview: 'El texto defiende tres ideas principales.',
    time: 'Viernes',
  },
  {
    id: '6',
    title: 'Verbos en italiano',
    preview: 'El passato prossimo se forma con dos partes.',
    time: '22 dic',
  },
];
