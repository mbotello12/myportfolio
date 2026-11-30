
import { Component } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing-page-giveaway',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './landing-page-giveaway.component.html',
  styleUrl: './landing-page-giveaway.component.css'
})
export class LandingPageGiveawayComponent {

  submitted = false;

  constructor(private seo: SeoService) {
    this.seo.updatePage(
      'Free Landing Page Giveaway | bot.Ello Development',
      'Two local businesses will receive a professionally designed landing page at no cost. Enter the bot.Ello Development giveaway for businesses in Beeville and Victoria, Texas.',
      '/landing-page-giveaway'
    );
  }

  submitForm(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    fetch('/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams(
        formData as any
      ).toString()
    })
      .then(() => {
        this.submitted = true;
        form.reset();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
      .catch(error => {
        console.error('Form submission failed:', error);
        alert('Something went wrong. Please try again.');
      });
  }
}