import type { APIRoute } from 'astro';
import { conteggiDomande, percorsiDati, datiPezzo } from '../../../lib/domande';

export async function getStaticPaths() {
  return percorsiDati(Object.keys(await conteggiDomande('fr')), 'fr');
}
export const GET: APIRoute = async ({ params }) =>
  new Response(JSON.stringify(await datiPezzo(params.materia!, 'fr')),
    { headers: { 'content-type': 'application/json' } });
