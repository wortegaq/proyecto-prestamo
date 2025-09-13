// src/evaluarsolicitud.ts
export type Perfil = 'estudiante' | 'empleado' | 'independiente' | 'retirado';

export interface Solicitud {
  score: number;
  moraActiva: boolean;
  ingresosVerificados: boolean;
  dti: number;
  antiguedadMeses: number;
  perfil: Perfil;
  garante?: boolean; // solo aplica a estudiantes
}

export function evaluarSolicitud(s: Solicitud): boolean {
  // Rechazo inmediato
  if (s.moraActiva || s.score < 600) return false;

  // Reglas base (estudiante puede sustituir por garante=true)
  const baseOk =
    s.perfil === 'estudiante'
      ? Boolean(s.garante) || (s.ingresosVerificados && s.dti <= 35)
      : s.ingresosVerificados && s.dti <= 35;

  if (!baseOk) return false;

  // Umbrales por perfil
  switch (s.perfil) {
    case 'estudiante':
      return Boolean(s.garante) || s.score >= 650;
    case 'empleado':
      return s.antiguedadMeses >= 6 && s.score >= 650;
    case 'independiente':
      return s.antiguedadMeses >= 12 && s.score >= 670;
    case 'retirado':
      return s.score >= 640;
    default:
      return false;
  }
}
