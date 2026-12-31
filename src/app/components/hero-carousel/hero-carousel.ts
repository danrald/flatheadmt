import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  EventEmitter,
  HostListener,
  Input,
  NgZone,
  Output,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import {
  NEVER,
  Subject,
  combineLatest,
  distinctUntilChanged,
  interval,
  map,
  startWith,
  switchMap,
} from 'rxjs';
import { HERO_SLIDES, HeroSlide, NavSectionId } from '../../data/flathead-data';

@Component({
  selector: 'app-hero-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-carousel.html',
})
export class HeroCarouselComponent {
  readonly slides: HeroSlide[] = HERO_SLIDES;
  readonly activeIndex = signal(0);
  readonly isPaused = signal(false);
  readonly intervalMs = 6000;

  private readonly _menuOpen = signal(false);
  @Input() set menuOpen(value: boolean) {
    this._menuOpen.set(value);
  }
  get menuOpen(): boolean {
    return this._menuOpen();
  }

  @Output() exploreSection = new EventEmitter<NavSectionId>();

  readonly activeSlide = computed<HeroSlide>(() => this.slides[this.activeIndex()]);
  readonly totalSlides = this.slides.length;
  readonly slideCounter = computed(
    () => `${String(this.activeIndex() + 1).padStart(2, '0')} / ${String(this.totalSlides).padStart(2, '0')}`
  );

  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  private readonly manualReset$ = new Subject<void>();
  private readonly isPaused$ = toObservable(this.isPaused);
  private readonly menuOpen$ = toObservable(this._menuOpen);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;

      this.ngZone.runOutsideAngular(() => {
        combineLatest([this.isPaused$, this.menuOpen$])
          .pipe(
            map(([paused, open]) => !paused && !open),
            distinctUntilChanged(),
            switchMap((canAutoPlay) =>
              canAutoPlay
                ? this.manualReset$.pipe(
                    startWith(undefined),
                    switchMap(() => interval(this.intervalMs))
                  )
                : NEVER
            ),
            takeUntilDestroyed(this.destroyRef)
          )
          .subscribe(() => {
            this.ngZone.run(() => {
              this.activeIndex.update((i) => (i + 1) % this.totalSlides);
            });
          });
      });
    });
  }

  next(): void {
    this.activeIndex.update((i) => (i + 1) % this.totalSlides);
    this.manualReset$.next();
  }

  prev(): void {
    this.activeIndex.update((i) => (i - 1 + this.totalSlides) % this.totalSlides);
    this.manualReset$.next();
  }

  goTo(index: number): void {
    if (index === this.activeIndex()) return;
    this.activeIndex.set(index);
    this.manualReset$.next();
  }

  togglePause(): void {
    this.isPaused.update((p) => !p);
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
    if (this._menuOpen()) return;
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (event.key === 'ArrowRight') {
      this.next();
    } else if (event.key === 'ArrowLeft') {
      this.prev();
    }
  }
}
