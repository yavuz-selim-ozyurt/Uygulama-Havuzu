export interface WeatherModel {
  city: string;
  temp: number;
  description: string;
  iconUrl: string;
  sunrise: string; // Swagger'da gelen ISO string'i saklıyoruz
}
