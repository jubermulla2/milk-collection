import { Component } from '@angular/core';
import { PanelMenuModule } from 'primeng/panelmenu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [PanelMenuModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {

  menu: MenuItem[] = [
    {
      label: 'Todays Collection',
      icon: 'pi pi-plus-circle',
      routerLink: '/milk-collection'
    },
    {
      label: 'Customers',
      icon: 'pi pi-users',
      routerLink: '/customers'
    },
    {
      label: 'All Collection',
      icon: 'pi pi-chart-bar',
      routerLink: '/all-milk-collection'
    },

    {
      label: 'Master',
      icon: 'pi pi-database',
      items: [
        { label: 'Export Bill', icon: 'pi pi-list', routerLink: '/option1' },
        { label: 'Option 2', icon: 'pi pi-cog', routerLink: '/option2' }
      ]
    }
  ];
}
