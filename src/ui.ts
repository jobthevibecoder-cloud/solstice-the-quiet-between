export class GameUI {
  public isDialogueOpen = false;
  public onStart: (() => void) | null = null;
  public onInteract: (() => void) | null = null;
  public onPulse: (() => void) | null = null;
  public onContinueDialogue: (() => void) | null = null;

  private readonly intro = document.querySelector<HTMLElement>('#intro-panel')!;
  private readonly boot = document.querySelector<HTMLElement>('#boot-screen')!;
  private readonly dialogue = document.querySelector<HTMLElement>('#dialogue-panel')!;
  private readonly prompt = document.querySelector<HTMLElement>('#interaction-prompt')!;
  private readonly toastNode = document.querySelector<HTMLElement>('#toast')!;
  private readonly endPanel = document.querySelector<HTMLElement>('#chapter-end')!;
  private readonly objectiveTitle = document.querySelector<HTMLElement>('#objective-title')!;
  private readonly objectiveCopy = document.querySelector<HTMLElement>('#objective-copy')!;
  private readonly memoryCount = document.querySelector<HTMLElement>('#memory-count')!;
  private readonly energyFill = document.querySelector<HTMLElement>('#energy-fill')!;
  private readonly healthLabel = document.querySelector<HTMLElement>('#health-label')!;
  private readonly locationLabel = document.querySelector<HTMLElement>('#location-label')!;
  private readonly dialogueName = document.querySelector<HTMLElement>('#dialogue-name')!;
  private readonly dialogueText = document.querySelector<HTMLElement>('#dialogue-text')!;
  private readonly interactionLabel = document.querySelector<HTMLElement>('#interaction-label')!;
  private toastTimer = 0;

  constructor() {
    document.querySelector<HTMLButtonElement>('#begin-button')?.addEventListener('click', () => {
      this.intro.classList.add('is-hidden');
      document.querySelector<HTMLElement>('#world-hint')?.classList.add('is-visible');
      this.onStart?.();
    });

    document.querySelector<HTMLButtonElement>('#dialogue-next')?.addEventListener('click', () => {
      this.hideDialogue();
      this.onContinueDialogue?.();
    });
    document.querySelector<HTMLButtonElement>('#dialogue-close')?.addEventListener('click', () => this.hideDialogue());
    document.querySelector<HTMLButtonElement>('#mobile-interact')?.addEventListener('click', () => this.onInteract?.());
    document.querySelector<HTMLButtonElement>('#mobile-pulse')?.addEventListener('click', () => this.onPulse?.());
    document.querySelector<HTMLButtonElement>('#return-button')?.addEventListener('click', () => {
      this.endPanel.classList.remove('is-visible');
    });

    const isTouch = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    if (isTouch) document.querySelector<HTMLElement>('#mobile-controls')?.classList.add('is-visible');
  }

  bootComplete(): void {
    this.boot.classList.add('is-hidden');
  }

  showDialogue(name: string, text: string): void {
    this.dialogueName.textContent = name;
    this.dialogueText.textContent = text;
    this.dialogue.classList.add('is-visible');
    this.isDialogueOpen = true;
  }

  hideDialogue(): void {
    this.dialogue.classList.remove('is-visible');
    this.isDialogueOpen = false;
  }

  updatePrompt(label: string | null): void {
    if (!label) {
      this.prompt.classList.remove('is-visible');
      return;
    }
    this.interactionLabel.textContent = label;
    this.prompt.classList.add('is-visible');
  }

  setObjective(title: string, copy: string): void {
    this.objectiveTitle.textContent = title;
    this.objectiveCopy.textContent = copy;
  }

  setEchoes(count: number): void {
    this.memoryCount.textContent = `${count} / 3`;
  }

  setEnergy(amount: number): void {
    this.energyFill.style.width = `${Math.max(0, Math.min(100, amount))}%`;
  }

  setHealth(label: string): void {
    this.healthLabel.textContent = label;
  }

  setLocation(label: string): void {
    this.locationLabel.textContent = label;
  }

  showToast(message: string): void {
    this.toastNode.textContent = message;
    this.toastNode.classList.add('is-visible');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.toastNode.classList.remove('is-visible'), 2300);
  }

  showEnding(): void {
    this.endPanel.classList.add('is-visible');
  }
}
