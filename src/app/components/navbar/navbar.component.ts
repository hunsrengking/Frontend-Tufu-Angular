import { Component, Output, EventEmitter, HostListener, ElementRef, signal, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();

  isDropdownOpen = signal(false);

  constructor(private eRef: ElementRef, private cdr: ChangeDetectorRef) {}

  toggleDropdown(event: Event) {
    event.stopPropagation();
    const isOpen = this.isDropdownOpen();
    console.log('Toggling dropdown, current:', isOpen, '-> new:', !isOpen);
    this.isDropdownOpen.set(!isOpen);
  }

  closeDropdown() {
    this.isDropdownOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isDropdownOpen.set(false);
    }
  }
}