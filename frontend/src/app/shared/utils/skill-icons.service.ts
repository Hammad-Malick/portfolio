import { Injectable } from '@angular/core';

// Mapping of skill names to devicon classes
export interface SkillIcon {
  iconClass: string;
  color: string;
}

@Injectable({
  providedIn: 'root'
})
export class SkillIconsService {
  private iconMap: { [key: string]: SkillIcon } = {
    // Frontend
    'Angular': { iconClass: 'devicon-angularjs-plain', color: 'text-red-600' },
    'React': { iconClass: 'devicon-react-original', color: 'text-cyan-500' },
    'Vue.js': { iconClass: 'devicon-vuejs-plain', color: 'text-green-500' },
    'TypeScript': { iconClass: 'devicon-typescript-plain', color: 'text-blue-600' },
    'JavaScript': { iconClass: 'devicon-javascript-plain', color: 'text-yellow-500' },
    'Next.js': { iconClass: 'devicon-nextjs-plain', color: 'text-white' },
    'HTML5': { iconClass: 'devicon-html5-plain', color: 'text-orange-600' },
    'CSS3': { iconClass: 'devicon-css3-plain', color: 'text-blue-500' },
    'Tailwind CSS': { iconClass: 'devicon-tailwindcss-plain', color: 'text-cyan-400' },
    'SASS': { iconClass: 'devicon-sass-original', color: 'text-pink-500' },
    'Redux': { iconClass: 'devicon-redux-original', color: 'text-purple-600' },
    'RxJS': { iconClass: 'devicon-rxjs-plain', color: 'text-pink-600' },
    
    // Backend
    'Node.js': { iconClass: 'devicon-nodejs-plain', color: 'text-green-600' },
    'NestJS': { iconClass: 'devicon-nestjs-plain', color: 'text-red-600' },
    'Express.js': { iconClass: 'devicon-express-original', color: 'text-gray-400' },
    'Python': { iconClass: 'devicon-python-plain', color: 'text-blue-500' },
    'Django': { iconClass: 'devicon-django-plain', color: 'text-green-700' },
    'FastAPI': { iconClass: 'devicon-fastapi-plain', color: 'text-teal-500' },
    'Java': { iconClass: 'devicon-java-plain', color: 'text-red-500' },
    'Spring Boot': { iconClass: 'devicon-spring-plain', color: 'text-green-600' },
    'GraphQL': { iconClass: 'devicon-graphql-plain', color: 'text-pink-600' },
    'REST APIs': { iconClass: 'devicon-nodejs-plain', color: 'text-green-500' },
    
    // Databases
    'MongoDB': { iconClass: 'devicon-mongodb-plain', color: 'text-green-500' },
    'PostgreSQL': { iconClass: 'devicon-postgresql-plain', color: 'text-blue-600' },
    'MySQL': { iconClass: 'devicon-mysql-plain', color: 'text-blue-500' },
    'Redis': { iconClass: 'devicon-redis-plain', color: 'text-red-600' },
    'Elasticsearch': { iconClass: 'devicon-elasticsearch-plain', color: 'text-yellow-500' },
    'DynamoDB': { iconClass: 'devicon-dynamodb-plain', color: 'text-blue-700' },
    'Firebase': { iconClass: 'devicon-firebase-plain', color: 'text-yellow-500' },
    
    // Tools & Cloud
    'Git': { iconClass: 'devicon-git-plain', color: 'text-orange-600' },
    'Docker': { iconClass: 'devicon-docker-plain', color: 'text-blue-500' },
    'Kubernetes': { iconClass: 'devicon-kubernetes-plain', color: 'text-blue-600' },
    'Jenkins': { iconClass: 'devicon-jenkins-plain', color: 'text-red-600' },
    'GitHub Actions': { iconClass: 'devicon-github-original', color: 'text-white' },
    'AWS': { iconClass: 'devicon-amazonwebservices-plain-wordmark', color: 'text-orange-500' },
    'Azure': { iconClass: 'devicon-azure-plain', color: 'text-blue-500' },
    'GCP': { iconClass: 'devicon-googlecloud-plain', color: 'text-blue-500' },
    'Terraform': { iconClass: 'devicon-terraform-plain', color: 'text-purple-600' },
    'Nginx': { iconClass: 'devicon-nginx-original', color: 'text-green-600' },
  };
  
  getIcon(skillName: string): SkillIcon | null {
    return this.iconMap[skillName] || null;
  }
  
  hasIcon(skillName: string): boolean {
    return !!this.iconMap[skillName];
  }
}
