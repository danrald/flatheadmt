import { AngularAppEngine, createRequestHandler } from '@angular/ssr';
import { getContext } from '@netlify/angular-runtime/context.mjs';
import { Console } from 'console';

const angularAppEngine = new AngularAppEngine({
  // Hosts allowed to be server-side rendered. Add any custom domain here.
  allowedHosts: ['localhost', '127.0.0.1', '*.netlify.app'],
});

/**
 * Netlify's build plugin looks for this export by name, so don't rename it.
 */
export async function netlifyAppEngineHandler(request: Request): Promise<Response> {
  const context = getContext();

  // API endpoints can be defined here, for example:
  // const pathname = new URL(request.url).pathname;
  // if (pathname === '/api/hello') {
  //   return Response.json({ message: 'Hello from the API' });
  // }

  const result = await angularAppEngine.handle(request, context);
  return result ?? new Response('Not found', { status: 404 });
}

/**
 * Request handler used by the Angular CLI (dev-server and during build).
 */
export const reqHandler = createRequestHandler(netlifyAppEngineHandler);
