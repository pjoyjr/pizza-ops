import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WorkstationSwitcher } from '../workstation-switcher/workstation-switcher';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, WorkstationSwitcher],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss'
})
export class AppShell {}