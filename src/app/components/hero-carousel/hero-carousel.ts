import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  EventEmitter,
  HostListener,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
  PLATFORM_ID,
  computed,
  signal,
} from '@angular/core';
import { HERO_SLIDES, HeroSlide, NavSectionId } from '../../data/flathead-data';

@Component({
  selector: 'app-hero-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-carousel.html',
})
export class HeroCarouselComponent implements OnInit, OnDestroy {
  readonly slides: HeroSlide[] = HERO_SLIDES;
  readonly activeIndex = signal(0);
  readonly isPaused = signal(false);
  readonly isHovered = signal(false);

  @Input() menuOpen = false;
  @Output() exploreSection = new EventEmitter<NavSectionId>();

  readonly activeSlide = computed<HeroSlide>(() => this.slides[this.activeIndex()]);
  readonly totalSlides = this.slides.length;
  readonly slideCounter = computed(
    () => `${String(this.activeIndex() + 1).padStart(2, '0')} / ${String(this.totalSlides).padStart(2, '0')}`
  );

  private readonly isBrowser: boolean;
  private timer: ReturnType<typeof setInterval> | null = null;
  private readonly intervalMs = 7000;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.startTimer();
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  next(): void {
    this.activeIndex.update((i) => (i + 1) % this.totalSlides);
    this.restartTimer();
  }

  prev(): void {
    this.activeIndex.update((i) => (i - 1 + this.totalSlides) % this.totalSlides);
    this.restartTimer();
  }

  goTo(index: number): void {
    if (index === this.activeIndex()) return;
    this.activeIndex.set(index);
    this.restartTimer();
  }

  togglePause(): void {
    this.isPaused.update((p) => !p);
    if (this.isPaused()) {
      this.clearTimer();
    } else {
      this.startTimer();
    }
  }

  onMouseEnter(): void {
    this.isHovered.set(true);
    this.clearTimer();
  }

  onMouseLeave(): void {
    this.isHovered.set(false);
    if (!this.isPaused()) {
      this.startTimer();
    }
  }

  onExplore(): void {
    this.exploreSection.emit(this.activeSlide().regionTag);
  }

  sectionLabel(id: NavSectionId): string {
    const map: Record<NavSectionId, string> = {
      towns: 'The Towns',
      lakes: 'Lakes',
      regions: 'Regions',
      rivers: 'Streams and Rivers',
      resources: 'Resources',
    };
    return map[id];
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (this.menuOpen) return;
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (event.key === 'ArrowRight') {
      this.next();
    } else if (event.key === 'ArrowLeft') {
      this.prev();
    }
  }

  private startTimer(): void {
    if (!this.isBrowser || this.isPaused()) return;
    this.clearTimer();
    this.timer = setInterval(() => {
      if (!this.menuOpen && !this.isHovered()) {
        this.activeIndex.update((i) => (i + 1) % this.totalSlides);
      }
    }, this.intervalMs);
  }

  private restartTimer(): void {
    if (this.isBrowser && !this.isPaused() && !this.isHovered()) {
      this.startTimer();
    }
  }

  private clearTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}
