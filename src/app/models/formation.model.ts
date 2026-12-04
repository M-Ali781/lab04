export interface Formation {
  id: number;
  titre: string;
  categorie: string;
}

export const FORMATIONS: Formation[] = [
  { id: 1, titre: 'Développement Web avec Angular', categorie: 'PROGRAMMATION_WEB' },
  { id: 2, titre: 'Spring Boot & API REST', categorie: 'BACKEND' },
  { id: 3, titre: 'Services SOAP avec JAX-WS', categorie: 'INTEGRATION' },
  { id: 4, titre: 'GraphQL et Apollo', categorie: 'API' }
];
