export interface Historia {
  slug: string;
  titulo: string;
  fecha: string;
  tipo: 'Crónica' | 'Actividad' | 'Anfitriones' | 'Transparencia';
  entradilla: string;
  cuerpo: string[];
  foto: string;
  semilla: number;
}

// Diario de campaña simulado.
export const historias: Historia[] = [
  {
    slug: 'laura-y-dani-se-quedan',
    titulo: 'Laura y Dani se quedan',
    fecha: '2027-07-08',
    tipo: 'Crónica',
    entradilla: 'Vinieron un mes a la casa junto al Tajo. Ya tienen contrato de alquiler y están empadronados. Son el primer hogar del piloto que da el paso.',
    cuerpo: [
      'Laura es desarrolladora y trabaja en remoto los cinco días. Dani es diseñador gráfico y va a Granada dos veces por semana. Pagaban 890 € por un piso interior en el centro de la ciudad. "No era el dinero solo. Era no tener un sitio donde trabajar sin oír la tele del vecino", cuenta Laura.',
      'Llegaron el 1 de junio. La primera semana la pasaron más en el coworking que en casa, conociendo a gente. Antonio, su anfitrión, les enseñó los caminos del Tajo y les presentó al fontanero, que acabó siendo el contacto que les avisó de una casa que se alquilaba en el barrio.',
      'Lo que más les costó: los días de Dani en Granada. "Casi cincuenta kilómetros de coche se hacen largos en invierno, eso lo tenemos claro. Pero nos compensa", dice él.',
      'Elena, la intermediaria municipal, les acompañó a firmar el contrato y a hacer el empadronamiento. Y Antonio les ha invitado a la fiesta de su calle.',
    ],
    foto: 'pueblo-nevado',
    semilla: 2,
  },
  {
    slug: 'sergio-y-nuria-vuelven-a-granada',
    titulo: 'Sergio y Nuria vuelven a Granada, y está bien',
    fecha: '2027-07-05',
    tipo: 'Crónica',
    entradilla: 'Probaron un mes con su bebé. Les gustó el pueblo, pero los trayectos no les salen. Esto también es un buen resultado.',
    cuerpo: [
      'Sergio trabaja en remoto toda la semana; Nuria tiene tres días presenciales en un hospital de Granada. Sobre el papel, encajaba. En la práctica, los turnos de Nuria y los horarios de la guardería no casaban con casi cincuenta kilómetros de coche por trayecto.',
      '"Vinimos sabiendo que podía no salir, y eso nos quitó presión", explica Nuria. "Nos llevamos un mes muy bonito y a Pilar, nuestra anfitriona, como amiga."',
      'Desde la campaña lo decimos claro: la estancia de prueba sirve para decidir con información de verdad. Si la respuesta es que no, la prueba ha funcionado igual. Su experiencia nos ha servido para añadir a las fichas los tiempos de trayecto en hora punta.',
    ],
    foto: 'carretera-noche',
    semilla: 8,
  },
  {
    slug: 'jornada-de-acogida-en-el-coworking',
    titulo: 'Una mañana en el coworking Termadomo',
    fecha: '2027-06-18',
    tipo: 'Actividad',
    entradilla: 'Doce personas, cuatro empresas distintas y un desayuno largo. Así fue la primera jornada de acogida para teletrabajadores.',
    cuerpo: [
      'La jornada empezó a las nueve con café y bizcocho de una vecina de la asociación. Los hogares en estancia se juntaron con gente que ya teletrabaja desde Alhama: una traductora, un programador y la gestora de una cooperativa de la comarca.',
      'Se habló de lo práctico: qué hacer cuando se va la luz, qué operadoras llegan mejor según la zona y cómo organizar los días presenciales en Granada compartiendo coche.',
      'La próxima jornada será en septiembre. Está abierta a cualquiera que esté pensando en probar.',
    ],
    foto: 'coworking-termadomo',
    semilla: 3,
  },
  {
    slug: 'carmen-anfitriona',
    titulo: 'Carmen: «Abrir la casa fue lo fácil»',
    fecha: '2027-06-10',
    tipo: 'Anfitriones',
    entradilla: 'La casa de sus padres llevaba seis años cerrada. Ahora tiene dos viviendas en el programa y una lista de espera.',
    cuerpo: [
      '"Lo que me frenaba era meter en casa a alguien que no conocía", cuenta Carmen. "Aquí te alquila quien conoce a alguien que te conoce. Si no, la casa se queda cerrada."',
      'Con Alhama Viva, la ventanilla municipal visita la vivienda, firma con ella las condiciones y conoce a cada hogar antes de que llegue. "Elena hace de ese conocido que te avala. Con eso me basta."',
      'Lo difícil, dice, ha sido otra cosa: "Ponerle precio. Yo no quería hacer negocio, quería que la casa tuviera vida. Al final lo pusimos entre los dos, con la ventanilla."',
    ],
    foto: 'ventana-abierta',
    semilla: 1,
  },
  {
    slug: 'primera-visita-de-exploracion',
    titulo: 'Así fue la primera visita de exploración',
    fecha: '2027-05-24',
    tipo: 'Actividad',
    entradilla: 'Siete hogares de Granada pasaron un sábado en Alhama viendo casas, el colegio, el centro de salud y el coworking.',
    cuerpo: [
      'La visita salió de Granada a las 9:30 en coches compartidos. La primera parada fue la ventanilla, donde Elena explicó cómo funciona la estancia y qué está comprobado y qué no.',
      'Después, tres casas abiertas con sus anfitriones, el colegio, el centro de salud por fuera y el coworking. Comida en el pueblo, cada uno lo suyo, y paseo por los Tajos.',
      'De esos siete hogares, cuatro han pedido estancia. La próxima visita es el sábado 31 de julio.',
    ],
    foto: 'casco-historico',
    semilla: 5,
  },
  {
    slug: 'mes-7-donde-estamos',
    titulo: 'Mes 7 del piloto: dónde estamos',
    fecha: '2027-07-15',
    tipo: 'Transparencia',
    entradilla: 'Diez hogares han venido a conocer Alhama, tres han completado su mes y uno se ha empadronado. Lo contamos todo, también lo que no está saliendo.',
    cuerpo: [
      'Las visitas de exploración van por encima de lo previsto: diez de doce a mitad de año. Las estancias van a ritmo: tres completadas y dos en curso, de un objetivo de seis.',
      'Lo que no sale tan bien: la vivienda para después de la estancia. Hay casas para probar, pero pocas para quedarse a largo plazo. Estamos hablando con más propietarios para que ofrezcan alquiler estable.',
      'También hemos aprendido que la conexión fuera del núcleo hay que medirla casa por casa. Por eso el cortijo de la vega sigue sin publicarse.',
      'Todas las cifras, el presupuesto ejecutado y el calendario están en la página de transparencia.',
    ],
    foto: 'sierra',
    semilla: 6,
  },
];
