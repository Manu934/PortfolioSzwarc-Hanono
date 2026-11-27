export const contact = {
  email: 'manuszwarc@gmail.com',
  instagram: 'manu.szwarc',
  linkedinName: 'Manu Szwarc',
  // Pegá acá la URL del perfil de LinkedIn (si queda vacía, se muestra solo el nombre)
  linkedinUrl: '',
}

export const navLinks = [
  { id: 'perfil', label: 'Perfil' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'materias', label: 'Materias' },
  { id: 'contacto', label: 'Contacto' },
]

export const heroStats = [
  { label: 'Nivel', value: <>5<sup>º</sup> año de secundaria</> },
  { label: 'Institución', value: 'ORT Argentina' },
  { label: 'Orientación', value: 'TIC' },
  { label: 'Promoción', value: '2026' },
]

export const record = [
  { label: 'Nombre', value: 'Manu Szwarc' },
  { label: 'Edad', value: '17 años' },
  { label: 'Colegio', value: 'ORT Argentina · Orientación TIC' },
  { label: 'Ciudad', value: 'CABA, Argentina' },
  { label: 'Objetivo', value: 'Medicina' },
  { label: 'Intereses', value: 'Cardiología, cuerpo humano y tecnología aplicada a la salud' },
]

export const timeline = [
  {
    kicker: '2022',
    title: 'Empecé la secundaria',
    text: 'Biología y una matemática más avanzada me abrieron la cabeza. El interés fue instantáneo.',
    state: 'done',
  },
  {
    kicker: 'Hoy · 2026',
    title: <>5<sup>º</sup> año</>,
    text: 'Estoy con mi proyecto de TIC y sigo avanzando en ciencias cada vez más exigentes, donde me destaco.',
    state: 'current',
  },
  {
    kicker: 'Próximo · 2027',
    title: 'CBC · UBA',
    text: 'El primer paso para entrar a Medicina en la Universidad de Buenos Aires.',
    state: 'next',
  },
  {
    kicker: 'La meta',
    title: 'Ser médico',
    text: 'Me inclino por la cardiología, aunque todas las especialidades me interesan.',
    state: 'goal',
  },
]

export const subjects = [
  {
    icon: 'dna',
    name: 'Biología',
    sub: 'Células, genética y cuerpo humano',
    medicine: 'Es la base de la medicina: entender cómo funciona el cuerpo para reconocer cuándo algo falla.',
    note: 'Aprendí sobre muchos sistemas del cuerpo humano: una gran base para la anatomía.',
  },
  {
    icon: 'molecule',
    name: 'Química',
    sub: 'Reacciones y moléculas',
    medicine: 'Permite entender cómo actúan los medicamentos y qué ocurre dentro de cada célula.',
    note: 'Mi profesora es de la UBA: ya me voy familiarizando con ese estilo de aprendizaje.',
  },
  {
    icon: 'wave',
    name: 'Física',
    sub: 'Fuerzas, ondas y energía',
    medicine: 'Presión arterial, rayos X, ecografías y resonancias son física aplicada al diagnóstico.',
    note: 'Fue un solo año, pero aprendí muchísimo y terminé con un 10.',
  },
  {
    icon: 'chart',
    name: 'Matemática',
    sub: 'Lógica y análisis de datos',
    medicine: 'Necesaria para calcular dosis, interpretar estadísticas y leer estudios científicos.',
    note: 'Estudio en ORT, uno de los colegios con mejor nivel matemático del país.',
  },
]

// Fondo CSS para una foto de public/images. La URL se hace absoluta porque una ruta
// relativa dentro de una variable CSS se resolvería contra la carpeta del .css (assets/).
export const photo = (name) => ({
  '--img': `url(${new URL(`${import.meta.env.BASE_URL}images/${name}`, document.baseURI).href})`,
})
