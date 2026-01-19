import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Portfolio, Hero, About, Skills, ExperienceItem, ProjectItem, EducationItem, Contact } from '../models/portfolio.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  // Signal for reactive portfolio data
  portfolio = signal<Portfolio | null>(null);
  isLoading = signal<boolean>(false);
  
  constructor(private http: HttpClient) {}
  
  getPortfolio(): Observable<Portfolio> {
    this.isLoading.set(true);
    return this.http.get<Portfolio>(`${environment.apiUrl}/portfolio`)
      .pipe(
        tap(data => {
          this.portfolio.set(data);
          this.isLoading.set(false);
        })
      );
  }
  
  updateHero(data: Partial<Hero>): Observable<Portfolio> {
    return this.http.patch<Portfolio>(`${environment.apiUrl}/portfolio/hero`, data)
      .pipe(
        tap(updatedPortfolio => {
          this.portfolio.set(updatedPortfolio);
        })
      );
  }
  
  updateAbout(data: About): Observable<Portfolio> {
    return this.http.patch<Portfolio>(`${environment.apiUrl}/portfolio/about`, data)
      .pipe(
        tap(updatedPortfolio => {
          this.portfolio.set(updatedPortfolio);
        })
      );
  }
  
  updateSkills(data: Partial<Skills>): Observable<Portfolio> {
    return this.http.patch<Portfolio>(`${environment.apiUrl}/portfolio/skills`, data)
      .pipe(
        tap(updatedPortfolio => {
          this.portfolio.set(updatedPortfolio);
        })
      );
  }
  
  updateExperience(experience: ExperienceItem[]): Observable<Portfolio> {
    return this.http.patch<Portfolio>(`${environment.apiUrl}/portfolio/experience`, { experience })
      .pipe(
        tap(updatedPortfolio => {
          this.portfolio.set(updatedPortfolio);
        })
      );
  }
  
  updateProjects(projects: ProjectItem[]): Observable<Portfolio> {
    return this.http.patch<Portfolio>(`${environment.apiUrl}/portfolio/projects`, { projects })
      .pipe(
        tap(updatedPortfolio => {
          this.portfolio.set(updatedPortfolio);
        })
      );
  }
  
  updateEducation(education: EducationItem[]): Observable<Portfolio> {
    return this.http.patch<Portfolio>(`${environment.apiUrl}/portfolio/education`, { education })
      .pipe(
        tap(updatedPortfolio => {
          this.portfolio.set(updatedPortfolio);
        })
      );
  }
  
  updateContact(data: Partial<Contact>): Observable<Portfolio> {
    return this.http.patch<Portfolio>(`${environment.apiUrl}/portfolio/contact`, data)
      .pipe(
        tap(updatedPortfolio => {
          this.portfolio.set(updatedPortfolio);
        })
      );
  }
}
