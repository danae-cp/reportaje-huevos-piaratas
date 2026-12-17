/* ==========================================================================
   DATOS EDITABLES DEL REPORTAJE
   Todo lo que dicen los globitos y el mini-juego retoma datos que ya están
   en reportaje.md (cifras, normas, hallazgos y frases del texto o de sus
   gráficas). No hay cifras ni marcas inventadas.
   ========================================================================== */

export const DATOS = {
  /** Frases de los globitos al tocar a un huevito (se rotan en orden). */
  frases: {
    organico: [
      'Un huevo orgánico certificado puede portar el sello “Orgánico México”, el código de certificación del organismo, el código otorgado por Senasica y el del operador.',
      'La certificación se obtiene de dos maneras: a través de Empresas Certificadoras o con Sistemas de Certificación Orgánica Participativa.',
      'En Jalisco, la producción de huevo orgánico certificado es marginal: 17 toneladas entre 2020 y abril de 2026.',
    ],
    pirata: [
      'Se ofrece como “orgánico” sin sello ni registro en Padrón, y cuesta cerca de 20 pesos más por docena que el convencional.',
      'Comercializar o etiquetar alimentos como “orgánicos” sin certificación es una infracción sancionada con multas de 5,000 a 15,000 veces el salario mínimo.',
      'El color del cascarón no determina si un huevo es orgánico: depende de la estirpe de la gallina.',
      'En Jalisco, Senasica registra menos de 3 toneladas de huevo orgánico certificado de enero a abril de 2026: 0.00052% de la producción.',
    ],
    convencional: [
      'Jalisco es el estado líder en la producción de huevo convencional en México: más de 1.7 millones de toneladas al año.',
      'Jalisco concentra más de la mitad de la producción nacional de huevo: 51.56% del total.',
      'La producción nacional de huevo orgánico no alcanza ni el 1% del total, de acuerdo con datos de Senasica.',
    ],
  },

  /** Mini-juego: pistas en el frente de cada caja y veredicto al voltear. */
  minijuego: {
    titulo: '¿Cuál es el verdadero y cuál el impostor?',
    ayuda: 'Lee las pistas de cada caja y toca la que crees que es el huevito PIRATA.',
    cartas: {
      organico: {
        pistas: [
          'Sello “Orgánico México” y registro en el Padrón de Senasica',
          'Certificado con código de certificación, código de Senasica y del operador',
        ],
        veredicto: '¡Certificación real!',
        insignia: 'Verificado',
        detalle: 'Su certificación se puede comprobar: tiene sello y registro en Padrón.',
      },
      pirata: {
        pistas: [
          'Se ofrece como “orgánico” sin sello ni registro en Padrón',
          'Sin lote, caducidad ni datos de certificación visibles',
        ],
        veredicto: '¡Impostor!',
        insignia: 'Pirata',
        detalle: 'Presume ser orgánico, pero su certificación no se localizó.',
      },
      convencional: {
        pistas: [
          'No se ofrece bajo la etiqueta de “orgánico”',
          'Cuesta menos que el huevo ofrecido como orgánico',
        ],
        veredicto: 'Convencional',
        insignia: 'Convencional',
        detalle: 'El color del cascarón no determina si es orgánico: depende de la estirpe de la gallina.',
      },
    },
    mensajes: {
      acierto: '¡Le atinaste! Cazaste al pirata a la primera. Voltea las otras cajas para ver quién es quién.',
      fallo: 'Casi... ese no era el impostor. Voltea las demás cajas y descubre al pirata.',
      final: 'Listo: ya conoces a los tres. Antes de pagar de más, pide el certificado y revisa el registro en el Padrón de Senasica.',
    },
  },
};
