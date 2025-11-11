import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-project',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  projects = [
    {
      title: 'Employee Dashboard',
      description: 'Angular + Tailwind admin panel for analytics and sales insights.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGFzaGJvYXJkfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
      live: '#',
      code: 'https://github.com/abhi3184/attendance_system'
    },
    {
      title: 'Agribid Website',
      description: 'Responsive developer portfolio built with Angular and modern animations.',
      image: 'https://media.istockphoto.com/id/2231582175/photo/bowl-of-split-pigeon-peas-or-toor-dal.webp?a=1&b=1&s=612x612&w=0&k=20&c=hdbmjBL5QCzoDXW2VoqBN9W9WZvNzjyLAsiFYb8DJQw=',
      live: '#',
      code: '#'
    },
    {
      title: 'PortFolio',
      description: 'Responsive developer portfolio built with Angular and modern animations.',
      image: 'https://media.istockphoto.com/id/2040237493/photo/person-checking-stock-market-graphs-on-smartphone-in-a-casual-setting.webp?a=1&b=1&s=612x612&w=0&k=20&c=TjrVhQwnIBMtsdaQUQ30nlYCtXjGh5xcx4POBs8Q6Xk=',
      live: '#',
      code: '#'
    },
    {
      title: 'Krushna Cargo',
      description: 'Real-time Deliveray tracking dashboard using Angular, RxJS, and APIs.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZGFzaGJvYXJkfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
      live: '#',
      code: '#'
    },
  ];

  constructor() {}

  ngOnInit(): void {}
}
