// /en/orientamento è lo storico test privato. La guida per gli studenti ha pagine distinte.
export const percorsoGuida = (lingua) => lingua === 'it' ? '/orientamento' : `/${lingua}/guida-esame`;
export const catalogoGuida = (lingua, materia) => lingua === 'it' ? materia : `${lingua}-${materia}`;
