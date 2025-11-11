import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.css']
})
export class ProjectDetailsComponent implements OnInit {
  project: any;
  
  projects = [
    {
      id: 0,
      title: 'E-Commerce Dashboard',
      description: 'A powerful analytics dashboard built using Angular, Tailwind, and Chart.js. It allows admins to monitor orders, sales, and performance in real time.',
      features: [
        'Interactive charts with Chart.js',
        'Admin authentication with JWT',
        'Responsive layout with Tailwind',
        'Dark mode support'
      ],
      technologies: ['Angular', 'TailwindCSS', 'Chart.js', 'Node.js', 'MongoDB'],
      screenshots: [
        'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=900&q=80'
      ],
      live: '#',
      code: '#'
    },
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'A sleek personal portfolio website showcasing projects, skills, and contact information with smooth scroll animations and responsive design.',
      features: [
        'Smooth scroll animations',
        'Fully responsive and mobile-friendly',
        'Dark and light mode toggle',
        'Dynamic routing using Angular'
      ],
      technologies: ['Angular', 'TailwindCSS', 'Bootstrap Icons', 'Framer Motion'],
      screenshots: [
        'https://images.unsplash.com/photo-1604147706283-d7112f10d985?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1581093588401-22d51b1a5b09?auto=format&fit=crop&w=900&q=80'
      ],
      live: '#',
      code: '#'
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.project = this.projects[id];
  }
}
