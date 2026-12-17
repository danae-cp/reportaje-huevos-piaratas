/* ==========================================================================
   BLOQUE 3b · DATOS EDITABLES
   ⚠️ Los textos son de EJEMPLO educativo. Sustitúyelos por los datos verificados
   de tu reportaje (cifras, normas, fuentes) antes de publicar.
   ========================================================================== */

export const DATOS = {
  /** Frases de los globitos al tocar a un huevito (se rotan en orden). */
  frases: {
    organico: [
      'Un sello orgánico real se puede verificar: busca el folio y la certificadora.',
      'Orgánico ≠ "de rancho" ≠ "natural". Son palabras distintas.',
      'Pide ver el distintivo oficial en el empaque, no solo un dibujito verde.',
    ],
    pirata: [
      '¡Shhh! Mi sello no tiene folio... ni certificadora... ni nada. 🏴‍☠️',
      'Me puse "orgánico" yo solito. ¿Quién lo va a revisar?',
      'Si el sello está chueco y sin respaldo, ojo: puede ser un impostor.',
    ],
    convencional: [
      '¡Ay! ¿Yo? Yo no presumo ser orgánico: estoy en mi etiqueta tal cual.',
      'Ser convencional no es malo; lo grave es que te vendan otro huevo disfrazado.',
      'La diferencia de precio es justo lo que los piratas quieren aprovechar.',
    ],
  },

  /** Cifras de la gráfica de precios (alturas proporcionales al valor). */
  precios: [
    { tipo: 'organico',     etiqueta: 'Orgánico certificado', valor: 78, color: 'var(--pasto)' },
    { tipo: 'pirata',       etiqueta: 'Orgánico "pirata"',    valor: 51, color: 'var(--tierra)' },
    { tipo: 'convencional', etiqueta: 'Convencional',         valor: 31, color: 'var(--hoja)' },
  ],

  /** Mini-juego: pistas en el frente de cada caja y veredicto al voltear. */
  minijuego: {
    titulo: '¿Cuál es el verdadero y cuál el impostor?',
    ayuda: 'Lee las pistas de cada caja y toca la que crees que es el huevito PIRATA.',
    cartas: {
      organico: {
        pistas: ['Sello con folio y certificadora visibles', 'Empaque con origen y razón social claros'],
        veredicto: '¡Certificación real!',
        insignia: 'Verificado',
        detalle: 'Su sello se puede comprobar con la certificadora.',
      },
      pirata: {
        pistas: ['Sello "orgánico" sin folio ni certificadora', 'Letras chuecas y leyendas como "natural" o "de rancho"'],
        veredicto: '¡Impostor!',
        insignia: 'Pirata',
        detalle: 'Presume un sello que nadie puede verificar.',
      },
      convencional: {
        pistas: ['No presume ser orgánico', 'Etiqueta básica y precio más bajo'],
        veredicto: 'Convencional',
        insignia: 'Honesto',
        detalle: 'No se disfraza: dice lo que es.',
      },
    },
    mensajes: {
      acierto: '¡Le atinaste! Cazaste al pirata a la primera. Voltea las otras cajas para ver quién es quién.',
      fallo:   'Casi... ese no era el impostor. Voltea las demás cajas y descubre al pirata.',
      final:   'Listo: ya conoces a los tres. Recuerda: pide el folio y la certificadora antes de pagar de más.',
    },
  },
};
