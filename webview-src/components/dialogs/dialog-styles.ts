// @ts-ignore
import { css } from 'lit';

export const dialogStyles = css`
  :host { display: contents; }
  .dialog-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  }
  .dialog {
    background: var(--vscode-editor-background);
    border: 1px solid var(--vscode-editorWidget-border);
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    min-width: 320px;
    max-width: 90vw;
    max-height: 90vh;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .dialog-header {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 16px;
    border-bottom: 1px solid var(--vscode-editorWidget-border);
    background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 92%, black 8%);
  }
  .dialog-title { font-size: 13px; font-weight: 700; }
  .dialog-close {
    width: 26px; height: 26px;
    border: 1px solid transparent; border-radius: 6px;
    background: transparent; color: var(--vscode-foreground);
    cursor: pointer; font-size: 20px; line-height: 24px; padding: 0;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .dialog-close:hover {
    background: rgba(127,127,127,0.14);
    border-color: var(--vscode-editorWidget-border);
  }
  .dialog-content {
    flex: 1 1 auto; min-height: 0; overflow: auto; padding: 16px;
  }
  .dialog-footer {
    flex: 0 0 auto; display: flex; gap: 8px; justify-content: flex-end;
    padding: 12px 16px; border-top: 1px solid var(--vscode-editorWidget-border);
    background: color-mix(in srgb, var(--vscode-sideBar-background, var(--vscode-editor-background)) 90%, white 10%);
  }
  .tab-bar {
    display: flex;
    gap: 0;
    flex-wrap: wrap;
    margin-bottom: 14px;
    border-bottom: 1px solid var(--vscode-editorWidget-border);
  }
  .tab-btn {
    position: relative;
    padding: 6px 14px;
    background: transparent;
    border: none;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    color: var(--vscode-foreground);
    opacity: 0.65;
    font-size: 12px;
    cursor: pointer;
    border-radius: 4px 4px 0 0;
    transition: opacity 0.15s, background 0.15s;
    white-space: nowrap;
  }
  .tab-btn:hover {
    opacity: 1;
    background: rgba(127,127,127,0.10);
  }
  .tab-btn.active {
    opacity: 1;
    font-weight: 600;
    border-bottom-color: var(--vscode-focusBorder, var(--vscode-button-background, #007acc));
    color: var(--vscode-foreground);
  }
`;
