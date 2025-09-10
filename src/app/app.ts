import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  imports: [CommonModule, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected title = 'Wellysson & Mariana - Site Romântico';
  protected isScrolled = false;
  protected currentSection = 'home';

  ngOnInit() {
    this.initializeAnimations();
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 50;
    this.updateCurrentSection();
  }

  private initializeAnimations() {
    // Adiciona efeitos de entrada suaves
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
        }
      });
    });

    // Observa elementos para animação
    setTimeout(() => {
      const elements = document.querySelectorAll('.fade-in');
      elements.forEach((el) => observer.observe(el));
    }, 100);
  }

  private updateCurrentSection() {
    const sections = ['home', 'about', 'gallery', 'memories'];
    const scrollPosition = window.scrollY + 100;

    for (const section of sections) {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop;
        const offsetBottom = offsetTop + element.offsetHeight;

        if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
          this.currentSection = section;
          break;
        }
      }
    }
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }

  // Métodos para interatividade
  protected onButtonClick(action: string) {
    switch (action) {
      case 'about':
        this.scrollToSection('about');
        break;
      case 'gallery':
        this.scrollToSection('gallery');
        break;
      case 'memories':
        this.scrollToSection('memories');
        break;
      case 'home':
        this.scrollToSection('home');
        break;
    }
  }

  // Efeito de partículas flutuantes
  protected createFloatingParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = Math.random() * 4 + 4 + 's';

    document.body.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 10000);
  }
}
