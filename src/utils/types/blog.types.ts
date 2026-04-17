export interface BlogType {
  title: string;
  image: string;
  category: 'Úryvek' | 'Povídka' | 'Novinka' | 'Ze zákulisí';
  date: string;
  excerpt: string;
  content: string;
}
