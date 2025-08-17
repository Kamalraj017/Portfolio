import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./home/home";
import { Projects } from "./projects/projects";
import { Skills } from "./skills/skills";
import { Certificates } from "./certificates/certificates";
import { Contact } from "./contact/contact";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Projects, Skills, Certificates, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('kamalPortfolio');
  

}

