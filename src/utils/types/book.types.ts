export interface BookType {
  id: string;
  title: string;
  author: string;
  illustrator?: string;
  image: string;
  gallery?: Array<string>;
  video?: string;
  youtubeLabel?: string;
  youtubeLink?: string;
  price: number;
  genre: string;
  tags?: Array<string>;
  link: string;
  buyLink?: string;
  description: string;
  longDescription?: string;
  excerpt?: string;
  authorDescription: string;
  custody?: string;
  type: string;
}
