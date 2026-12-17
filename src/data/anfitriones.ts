import type { Anfitrion } from './tipos';

// Personas ficticias. Cualquier parecido con vecinos reales es casual.
export const anfitriones: Anfitrion[] = [
  {
    id: 'a-carmen',
    nombre: 'Carmen',
    edad: '60 años',
    perfil: 'propietaria',
    presentacion:
      'La casa era de mis padres y llevaba seis años cerrada. Me daba pena verla así y miedo alquilarla a cualquiera. Con la ventanilla de por medio me quedo tranquila, y la verdad es que me gusta tener gente joven en la calle otra vez.',
    ofrece: ['Te enseño dónde se compra cada cosa', 'Te presento en la asociación de vecinos', 'Una tarde de migas el primer fin de semana'],
    desde: 'Anfitriona desde mayo de 2027',
    color: 'terra',
  },
  {
    id: 'a-antonio',
    nombre: 'Antonio',
    edad: '72 años',
    perfil: 'vecino',
    presentacion:
      'He vivido siempre aquí, junto al Tajo. Me sé los caminos, quién arregla una persiana y a qué hora pasa el panadero. Si alguien viene a probar, que no se sienta forastero la primera semana.',
    ofrece: ['Paseo por los caminos del Tajo', 'Contactos de fontanero, electricista y huerta', 'Café en la plaza cuando quieras'],
    desde: 'Anfitrión desde mayo de 2027',
    color: 'teal',
  },
  {
    id: 'a-lucia',
    nombre: 'Lucía',
    edad: '38 años',
    perfil: 'retornada',
    presentacion:
      'Me fui a Madrid con dieciocho años y volví en 2023 con mi pareja. Trabajo en remoto para una consultora. Sé lo que da miedo de este paso porque yo también lo di, y sé lo que no te cuentan.',
    ofrece: ['Te cuento cómo nos organizamos con el teletrabajo', 'Te llevo al coworking el primer día', 'Te presento a otras familias del colegio'],
    desde: 'Anfitriona desde junio de 2027',
    color: 'gold',
  },
  {
    id: 'a-paco',
    nombre: 'Paco',
    edad: '55 años',
    perfil: 'propietario',
    presentacion:
      'Tengo la casa del huerto a las afueras. Si te gusta mancharte las manos, la huerta es tuya mientras estés. Si no, también: el tomate se come igual.',
    ofrece: ['La huerta y lo que dé ese mes', 'Leña y consejo para la chimenea', 'Te acerco en coche si lo necesitas'],
    desde: 'Anfitrión desde mayo de 2027',
    color: 'coral',
  },
  {
    id: 'a-encarni-manuel',
    nombre: 'Encarni y Manuel',
    edad: '50 y 53 años',
    perfil: 'pareja',
    presentacion:
      'Reformamos el cortijo de la familia pensando en alquilarlo a turistas, pero preferimos que lo viva alguien que quiera quedarse en la comarca. Estamos a cuatro kilómetros, en la casa de al lado.',
    ofrece: ['Vecinos a un paso para lo que haga falta', 'Huevos de nuestras gallinas', 'Ruta por la vega al atardecer'],
    desde: 'En proceso de alta',
    color: 'navy',
  },
  {
    id: 'a-rafael',
    nombre: 'Rafael',
    edad: '44 años',
    perfil: 'retornado',
    presentacion:
      'Volví de Granada hace tres años y monté un pequeño taller de bicis. Ofrezco el ático porque vivo abajo y me sobra. Si eres de salir a rodar, ya tienes compañero.',
    ofrece: ['Rutas en bici por la sierra', 'Te presento al club deportivo', 'Préstamo de bici durante la estancia'],
    desde: 'Anfitrión desde junio de 2027',
    color: 'teal',
  },
  {
    id: 'a-dolores',
    nombre: 'Dolores',
    edad: '67 años',
    perfil: 'propietaria',
    presentacion:
      'Fui maestra en el colegio treinta años. Mi casa es grande y está al lado. Me encanta que haya otra vez niños corriendo por el patio, aunque sea un mes.',
    ofrece: ['Te explico cómo funciona el colegio y la AMPA', 'Tardes de cuento para los pequeños', 'Recetas de la abuela'],
    desde: 'Anfitriona desde mayo de 2027',
    color: 'gold',
  },
  {
    id: 'a-pilar',
    nombre: 'Pilar',
    edad: '31 años',
    perfil: 'vecina',
    presentacion:
      'Soy enfermera en el centro de salud y alquilo el estudio de abajo. Sé lo que es llegar a un sitio sin conocer a nadie: yo vine por trabajo y me quedé.',
    ofrece: ['Te cuento cómo pedir cita y empadronarte', 'Plan de cañas los viernes', 'Te presento al grupo de senderismo'],
    desde: 'Anfitriona desde junio de 2027',
    color: 'coral',
  },
];

export const intermediaria = {
  nombre: 'Elena Márquez',
  cargo: 'Intermediaria municipal de acogida',
  presentacion:
    'Soy la persona de contacto entre los hogares que vienen a probar y los vecinos que abren su casa. Visito cada vivienda antes de publicarla, mido la conexión, reviso que se pueda vivir y teletrabajar en ella y acompaño la estancia de principio a fin. Si al final decides quedarte, te ayudo con el alquiler a largo plazo y el empadronamiento. Si decides que no, también está bien.',
};
