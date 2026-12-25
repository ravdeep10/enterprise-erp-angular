/**
 * Replaces the startup loading indicator with an error message.
 * Uses plain DOM because Angular is not running when startup fails.
 */
export function showStartupError(host: Element, retry: () => void): void {
  const container = document.createElement('div');
  container.className = 'startup';
  container.setAttribute('role', 'alert');

  const heading = document.createElement('h1');
  heading.textContent = "Couldn't start the application";

  const message = document.createElement('p');
  message.textContent = 'Please check your connection and try again.';

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Retry';
  button.addEventListener('click', retry);

  container.append(heading, message, button);
  host.replaceChildren(container);
}
