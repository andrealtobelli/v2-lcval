import items from './portfolio-items.json'

// Fotos em /public/portfolio: NNN.webp (1600px, lightbox) e NNN-t.webp (640px, grade).
// `items` guarda id, categoria e proporção da miniatura (w/h) para reservar espaço sem layout shift.
export const portfolio = {
  categories: [
    { id: 'todos', label: 'Todos' },
    { id: 'casamento', label: 'Casamento' },
    { id: 'festa-infantil', label: 'Festa Infantil' },
    { id: 'festa-de-15', label: 'Festa de 15' },
  ],
  items,
}

export const categoryLabel = (id) => portfolio.categories.find((category) => category.id === id)?.label ?? ''
