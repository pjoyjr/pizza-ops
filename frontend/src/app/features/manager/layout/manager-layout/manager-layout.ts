import { Component } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';

@Component({
  selector: 'app-manager-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './manager-layout.html',
  styleUrl: './manager-layout.scss'
})
export class ManagerLayout {
  readonly navigationItems = [
    { label: 'Dashboard', route: '/manager', available: true },
    { label: 'Inventory', route: '/manager/inventory', available: false },
    { label: 'Recipes', route: '/manager/recipes', available: false },
    { label: 'Menu', route: '/manager/menu', available: false },
    { label: 'Suppliers', route: '/manager/suppliers', available: false },
    { label: 'Employees', route: '/manager/employees', available: false },
    { label: 'Scheduling', route: '/manager/scheduling', available: false },
    { label: 'Payroll', route: '/manager/payroll', available: false },
    { label: 'Finances', route: '/manager/finances', available: false }
  ];
}