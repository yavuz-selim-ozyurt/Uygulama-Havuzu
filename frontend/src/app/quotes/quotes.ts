import { Component } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quotes',
  standalone: true,
  templateUrl: './quotes.html',
  styleUrls: ['./quotes.css'],
  imports: [CommonModule, HttpClientModule]
})
export class Quotes {
  apiUrl = 'https://localhost:58445/api/quote/random'; // ✅ Backend endpoint
  quoteText: string = '';
  quoteAuthor: string = '';

  constructor(private http: HttpClient) {}

  getQuote(): void {
    this.http.get<any>(this.apiUrl).subscribe({
      next: (data) => {
        this.quoteText = data.text;
        this.quoteAuthor = data.author;
      },
      error: (err) => console.error('Hata:', err)
    });
  }

  // ✅ Twitter paylaşım linki oluşturucu
  twitterShareUrl(): string {
    const text = `"${this.quoteText}" — ${this.quoteAuthor}`;
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  }
}
