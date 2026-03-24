import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem('token');

  let request = req;

  if (token) {
    request = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(request).pipe(
    catchError((error) => {

      switch (error.status) {

        case 401:
          alert('Sesión inválida. Inicie sesión nuevamente');
          localStorage.removeItem('token');
          break;

        case 403:
          alert('Acceso no permitido');
          break;

        case 500:
          alert('Error interno del servidor');
          break;

        case 0:
          alert('No hay conexión con el servidor');
          break;

        default:
          alert('Ocurrió un error inesperado');
      }

      return throwError(() => error);
    })
  );
};