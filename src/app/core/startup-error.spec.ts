import { showStartupError } from './startup-error';

describe('showStartupError', () => {
  it('should replace the loading indicator with an error and a working retry button', () => {
    const host = document.createElement('div');
    host.innerHTML = '<p>Loading…</p>';
    let retries = 0;

    showStartupError(host, () => retries++);
    host.querySelector('button')?.click();

    expect(host.textContent).not.toContain('Loading');
    expect(host.querySelector('[role="alert"]')?.textContent).toContain("Couldn't start");
    expect(retries).toBe(1);
  });
});
