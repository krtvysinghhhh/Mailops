export class TlsRptReportGenerator {
  static build(domain: string, successCount: number, failCount: number): object {
    return { 'organization-name': 'Mailops Edge', 'date-range': { 'start-datetime': new Date().toISOString() }, 'policies': [{ 'policy': { 'policy-type': 'sts' }, 'summary': { 'total-successful-session-count': successCount, 'total-failure-session-count': failCount } }] };
  }
}
