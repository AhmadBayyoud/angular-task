import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-dropdown',
  standalone: false,
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.css',
})
export class DropdownComponent implements OnInit {
  @Input() options: any[] = [];
  @Input() placeholder: string = 'select a value';
  @Output() optionSelect: EventEmitter<string> = new EventEmitter<string>();

  constructor() {}

  ngOnInit(): void {}

  handleSelect(event: any) {
    this.optionSelect.emit(event.target.value);
  }
}
