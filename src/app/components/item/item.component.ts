import {
  Component,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  EventEmitter,
} from '@angular/core';
import { Item } from '../../interfaces/iItem';
import { ItemEventEmitter } from './itemEmitter';

@Component({
  standalone: false,
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.css'],
})
export class ItemComponent implements OnInit, OnChanges {
  @Input() item!: Item;
  @Output() emitindoItemParaEditar: ItemEventEmitter = new ItemEventEmitter();
  @Output() emitindoIdParaDeletar: ItemEventEmitter = new ItemEventEmitter();

  constructor() {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {}

  alternarComprado(): void {
    this.item.comprado = !this.item.comprado;
  }

  editarItem() {
    this.emitindoItemParaEditar.emit(this.item);
  }

  deletarItem() {
    this.emitindoIdParaDeletar.emit(this.item.id);
  }

  ngOnDestroy() {}
}
