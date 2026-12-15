import { ChangeDetectionStrategy, Component } from '@angular/core';

declare const data: {
  About: {
    NavTabs: { id: string; name: string }[];
    experience: { role: string; organization: string; period: string; location: string; highlights: string[] }[];
    education: { degree: string; college: string; duration: string; percentage: string }[];
    name: string;
    image: string;
    about: { 'tech-stats': string; bio: string; 'IDE, Editors & Tools': string[] };
    skills: { skill: string; progress: string }[][];
  };
};

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./about.component.css'],
  standalone: false
})
export class AboutComponent {
  readonly aboutData = data.About;
  readonly jobs = this.aboutData.experience.map(job => ({
    title: job.role, organization: job.organization,
    period: job.period + ' · ' + job.location, details: job.highlights
  }));
  readonly schools = this.aboutData.education.map(school => ({
    title: school.degree, organization: school.college,
    period: school.duration, details: [school.percentage]
  }));
  activeIndex = 0;

  get activeTab() {
    return this.aboutData.NavTabs[this.activeIndex].id;
  }

  onTabKey(event: KeyboardEvent, index: number) {
    const tabs = this.aboutData.NavTabs;
    switch (event.key) {
      case 'ArrowLeft': index = (index + tabs.length - 1) % tabs.length; break;
      case 'ArrowRight': index = (index + 1) % tabs.length; break;
      case 'Home': index = 0; break;
      case 'End': index = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    this.activeIndex = index;
    document.getElementById(this.activeTab + '-tab')?.focus();
  }
}
