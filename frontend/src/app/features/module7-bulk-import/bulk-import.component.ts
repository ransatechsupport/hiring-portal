import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-bulk-import',
  standalone: true,
  template: `
    <div class="page-container">
      <div class="card placeholder-card">
        <span class="coming-soon">Coming soon</span>
        <h1>Bulk Import</h1>
        <p class="subtitle">
          Upload CSV spreadsheets to import multiple applicants into the portal at once.
        </p>

        <div class="connection-box" [class.ok]="connected()" [class.err]="failed()">
          @if (connected()) {
            <strong>Backend connected</strong> &mdash; {{ statusText() }}
          } @else if (failed()) {
            <strong>Backend not reachable</strong> &mdash; Check that FastAPI is running on port 8000.
          } @else {
            Checking backend connection...
          }
        </div>
      </div>
    </div>
  `,
})
export class BulkImportComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  readonly connected = signal(false);
  readonly failed = signal(false);
  readonly statusText = signal('');

  ngOnInit(): void {
    this.http
      .get<{ module: string; status: string }>(`${this.auth.apiUrl}/import/ping`)
      .subscribe({
        next: (res) => {
          this.connected.set(true);
          this.statusText.set(`${res.module} (${res.status})`);
        },
        error: () => this.failed.set(true),
      });
  }
}
