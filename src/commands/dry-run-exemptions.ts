/**
 * Registro de comandos exentos de `--dry-run` (Estándares de CLI, requerimiento
 * dry-run, ADR-008): cada entrada documenta por qué ese comando no implementa
 * el mecanismo compartido de src/dry-run.ts.
 */
export const DRY_RUN_EXEMPTIONS: Record<string, string> = {
  hello: 'comando de ejemplo sin efectos secundarios: solo imprime un saludo, no requiere --dry-run',
  next: 'solo lectura, sin efectos secundarios',
  find: 'solo lectura, sin efectos secundarios',
  list: 'solo lectura, sin efectos secundarios',
};
