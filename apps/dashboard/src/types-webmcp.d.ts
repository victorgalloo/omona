/**
 * WebMCP declarativo (https://github.com/webmachinelearning/webmcp, declarative-api-explainer):
 * `toolname`/`tooldescription` en <form> y `toolparamdescription` en sus campos exponen el
 * formulario como herramienta a un agente que corre en el navegador. React los pasa tal cual
 * al DOM; aquí solo se declaran para TypeScript.
 */
import 'react';

declare module 'react' {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
  }
  interface InputHTMLAttributes<T> {
    toolparamdescription?: string;
  }
}
