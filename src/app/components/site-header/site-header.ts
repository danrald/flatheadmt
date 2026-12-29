import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  Inject,
  Input,
  Output,
  EventEmitter,
  PLATFORM_ID,
  computed,
  signal,
} from '@angular/core';
import { NAV_SECTIONS, NavSection, NavSectionId } from '../../data/flathead-data';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './site-header.html',
})
export class SiteHeaderComponent {
  readonly sections: NavSection[] = NAV_SECTIONS;

  @Input() set activeSection(value: NavSectionId | null) {
    this._activeSection.set(value);
  }
  @Output() activeSectionChange = new EventEmitter<NavSectionId | null>();

  private readonly _activeSection = signal<NavSectionId | null>(null);
  readonly currentSectionId = this._activeSection.asReadonly();
  readonly mobileMenuOpen = signal(false);
  readonly isScrolled = signal(false);

  readonly activeSectionData = computed<NavSection | null>(() => {
    const id = this._activeSection();
    if (!id) return null;
    return this.sections.find((s) => s.id === id) ?? null;
  });

  readonly isPanelOpen = computed(() => this._activeSection() !== null);

  private readonly isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  toggleSection(id: NavSectionId): void {
    const next = this._activeSection() === id ? null : id;
    this._activeSection.set(next);
    this.activeSectionChange.emit(next);
    this.mobileMenuOpen.set(false);
  }

  toggleMobileSection(id: NavSectionId): void {
    const next = this._activeSection() === id ? null : id;
    this._activeSection.set(next);
    this.activeSectionChange.emit(next);
  }

  closeAll(): void {
    this._activeSection.set(null);
    this.activeSectionChange.emit(null);
    this.mobileMenuOpen.set(false);
  }

  toggleMobileDrawer(): void {
    this.mobileMenuOpen.update((v) => !v);
    if (!this.mobileMenuOpen()) {
      this._activeSection.set(null);
      this.activeSectionChange.emit(null);
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && (this.isPanelOpen() || this.mobileMenuOpen())) {
      this.closeAll();
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!this.isBrowser) return;
    this.isScrolled.set(window.scrollY > 36);
  }
}
