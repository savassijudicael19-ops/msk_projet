import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // ← Ajouter cette ligne
@Component({
  selector: 'app-faq',
  imports: [RouterModule,CommonModule],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
   host: {
    'ngSkipHydration': 'true'
  }
})
export class Faq {

   openFaqIndex: number | null = null;

  toggleFaq(index: number): void {
    if (this.openFaqIndex === index) {
      this.openFaqIndex = null;
    } else {
      this.openFaqIndex = index;
    }
  }
}

