import { evaluarSolicitud, Solicitud } from '../evaluarsolicitud';

describe('Evaluar Solicitud', () => {
  it('Rechazo inmediato por moraActiva', () => {
    const s: Solicitud = { score: 700, moraActiva: true, ingresosVerificados: true, dti: 20, antiguedadMeses: 10, perfil: 'empleado' };
    expect(evaluarSolicitud(s)).toBe(false);
  });

  it('Rechazo inmediato por score < 600', () => {
    const s: Solicitud = { score: 590, moraActiva: false, ingresosVerificados: true, dti: 20, antiguedadMeses: 10, perfil: 'empleado' };
    expect(evaluarSolicitud(s)).toBe(false);
  });

  it('Estudiante aprobado por garante', () => {
    const s: Solicitud = { score: 500, moraActiva: false, ingresosVerificados: false, dti: 50, antiguedadMeses: 0, perfil: 'estudiante', garante: true };
    expect(evaluarSolicitud(s)).toBe(true);
  });

  it('Empleado aprobado con requisitos', () => {
    const s: Solicitud = { score: 700, moraActiva: false, ingresosVerificados: true, dti: 20, antiguedadMeses: 6, perfil: 'empleado' };
    expect(evaluarSolicitud(s)).toBe(true);
  });

  it('Independiente rechazado por score bajo', () => {
    const s: Solicitud = { score: 660, moraActiva: false, ingresosVerificados: true, dti: 20, antiguedadMeses: 15, perfil: 'independiente' };
    expect(evaluarSolicitud(s)).toBe(false);
  });

  it('Retirado aprobado con score >= 640', () => {
    const s: Solicitud = { score: 650, moraActiva: false, ingresosVerificados: true, dti: 20, antiguedadMeses: 0, perfil: 'retirado' };
    expect(evaluarSolicitud(s)).toBe(true);
  });
});
