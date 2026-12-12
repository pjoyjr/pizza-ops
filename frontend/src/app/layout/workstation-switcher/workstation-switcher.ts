import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-workstation-switcher',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './workstation-switcher.html',
  styleUrl: './workstation-switcher.scss'
})
export class WorkstationSwitcher {
  readonly workstations = [
    { label: 'Point of Sale', route: '/pos' },
    { label: 'Kitchen', route: '/kitchen' },
    { label: 'Manager', route: '/manager' }
  ];
}