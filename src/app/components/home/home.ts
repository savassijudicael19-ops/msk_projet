import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
/*
  slides = [
    {
      title: "Solutions Réseau Innovantes",
      description: "Infrastructure réseau complète et sécurisée pour votre entreprise",
      color: "from-emerald-500 to-teal-600"
    },
    {
      title: "Développement Web & Mobile",
      description: "Applications performantes et design moderne pour tous vos besoins",
      color: "from-blue-500 to-cyan-600"
    },
    {
      title: "Cybersécurité",
      description: "Protection optimale de vos données et systèmes informatiques",
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Support Technique 24/7",
      description: "Une équipe dédiée à votre service à tout moment",
      color: "from-orange-500 to-red-600"
    }
  ];*/


  // Dans votre composant
slides = [
  {
    title: 'Design Innovant',
    description: 'Des créations uniques qui marquent les esprits',
    color: 'from-blue-500 to-violet-600'
  },
  {
    title: 'Développement Sur-Mesure',
    description: 'Des solutions adaptées à vos besoins spécifiques',
    color: 'from-violet-500 to-blue-600'
  },
  {
    title: 'Expertise Digitale',
    description: '5 ans d\'expérience au service de votre réussite',
    color: 'from-blue-600 to-violet-700'
  }
];

currentSlide = 0;

nextSlide() {
  this.currentSlide = (this.currentSlide + 1) % this.slides.length;
}

prevSlide() {
  this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
}

scrollToSection(section: string) {
  // Votre logique de scroll vers la section
  const element = document.getElementById(section);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
/*
  currentSlide = 0;

  scrollToSection(sectionId: string) {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }
*/
}
