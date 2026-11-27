export const contact = {
  email: 'fedehanono@gmail.com',
  instagram: 'federicohanono',
  whatsapp: '11 4050-0320',
  whatsappLink: 'https://wa.me/5491140500320',
}

export const navLinks = [
  { id: 'quien-soy', num: '01', label: 'Quién soy' },
  { id: 'mi-juego', num: '02', label: 'Mi juego' },
  { id: 'el-camino', num: '03', label: 'El camino' },
  { id: 'contacto', num: '05', label: 'Contacto' },
]

export const stats = [
  { value: '17', label: 'Años' },
  { value: '04', label: 'Años jugando' },
  { value: '02', label: 'Veces por semana' },
  { value: '7ª', label: 'Finalista en mi primer torneo', accent: true },
]

export const profile = [
  { label: 'Edad', value: '17 años' },
  { label: 'País', value: 'Argentina' },
  { label: 'Posición', value: 'Revés' },
  { label: 'Golpe favorito', value: 'Smash' },
  { label: 'Frecuencia', value: '2 veces por semana' },
  { label: 'Mejor resultado', value: 'Final Torneo de 7ª' },
]

export const timeline = [
  { kicker: 'Hace 4 años', title: 'Mi hermano', text: 'Empecé a jugar por él. Ahí arrancó todo.' },
  { kicker: 'Primer torneo', title: 'Final en 7ª', text: 'Mi primer torneo y llegué a la final.' },
  { kicker: 'Hoy · 17 años', title: 'Dos veces por semana', text: 'Juego todas las semanas, sin cortar.', current: true },
  { kicker: 'La meta', title: 'Primera', text: 'Llegar a la máxima categoría.', goal: true },
  { kicker: 'El sueño', title: 'Mundial', text: 'Vestir la celeste y blanca y representar a Argentina.', dream: true },
]

// Fondo CSS para una foto de public/images. La URL se hace absoluta porque una ruta
// relativa dentro de una variable CSS se resolvería contra la carpeta del .css (assets/).
export const photo = (name) => ({
  '--img': `url(${new URL(`${import.meta.env.BASE_URL}images/${name}`, document.baseURI).href})`,
})
