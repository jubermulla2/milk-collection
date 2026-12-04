import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-last-milk-entries',
  standalone: true,
  imports: [CommonModule, TableModule, CardModule],
  templateUrl: './last-milk-entries.component.html',
  styleUrl: './last-milk-entries.component.scss'
})
export class LastMilkEntriesComponent {

  @Input() data: any[] = [];

}
