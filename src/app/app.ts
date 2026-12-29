import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteHeaderComponent } from './components/site-header/site-header';
import { HeroCarouselComponent } from './components/hero-carousel/hero-carousel';
import { NAV_SECTIONS, NavSection, NavSectionId } from './data/flathead-data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, SiteHeaderComponent, HeroCarouselComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly sections: NavSection[] = NAV_SECTIONS;
  readonly activeSection = signal<NavSectionId | null>(null);

  onActiveSectionChange(section: NavSectionId | null): void {
    this.activeSection.set(section);
  }

  openSectionFromPage(section: NavSectionId): void {
    this.activeSection.set(section);
  }
}
