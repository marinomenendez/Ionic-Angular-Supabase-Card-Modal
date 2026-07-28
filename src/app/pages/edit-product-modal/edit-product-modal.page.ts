import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonButtons, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonTitle, IonToolbar, ModalController } from '@ionic/angular/standalone';
import { SupabaseService } from 'src/app/services/supabase.service';

@Component({
  selector: 'app-edit-product-modal',
  templateUrl: './edit-product-modal.page.html',
  styleUrls: ['./edit-product-modal.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonItem, IonLabel, IonInput, IonButton, IonButtons]
})
export class EditProductModalPage implements OnInit {

  //Recogemos la variable que viene del componente padre
  @Input() producto: any;

  constructor(private modalCtrl: ModalController,  private supabaseService:  SupabaseService) {}

  ngOnInit() {}

  async guardar() {
    const { error } =
      await this.supabaseService.supabase.from('productos')
            .update({
              nombre:
                this.producto.nombre,
              precio:
                this.producto.precio,
              unidades:
                this.producto.unidades,
              imagen:
                this.producto.imagen
            })
            .eq('id', this.producto.id);
    if (error) {
      console.error(error);
      return;
    }
    this.modalCtrl.dismiss(true);
  }

  close() {
    this.modalCtrl.dismiss(true);
  }

  async eliminar() {
    confirm("¿Estás seguro de que deseas eliminar el producto con ID " + this.producto.id + "?") &&
      await this.supabaseService.supabase.from('productos')
            .delete({
            })
            .eq('id', this.producto.id);

    this.modalCtrl.dismiss(true);
  }

}
