// src/app/services/photo.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Photo } from '../models/photo';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/photos';
  private photos: Photo[] = [];
  private nextId = 1;

  constructor(private http: HttpClient) {}


  getPhotos(): Observable<Photo[]> {
    if (this.photos.length === 0) {
      return this.http.get<Photo[]>(`${this.apiUrl}?_limit=20`);
    }
    return of(this.photos);
  }


  getPhoto(id: number): Observable<Photo | undefined> {
    const photo = this.photos.find(p => p.id === id);
    if (photo) {
      return of(photo);
    }
    return this.http.get<Photo>(`${this.apiUrl}/${id}`);
  }


  createPhoto(photo: Omit<Photo, 'id'>): Observable<Photo> {
    const newPhoto: Photo = {
      ...photo,
      id: this.getNextId()
    };
    this.photos.push(newPhoto);
    return of(newPhoto);
  }

 
  updatePhoto(id: number, photo: Photo): Observable<Photo> {
    const index = this.photos.findIndex(p => p.id === id);
    if (index !== -1) {
      this.photos[index] = photo;
      return of(photo);
    }
    return this.http.put<Photo>(`${this.apiUrl}/${id}`, photo);
  }


  deletePhoto(id: number): Observable<void> {
    const index = this.photos.findIndex(p => p.id === id);
    if (index !== -1) {
      this.photos.splice(index, 1);
    }
    return of(void 0);
  }


  setPhotos(photos: Photo[]): void {
    this.photos = photos;
    this.nextId = Math.max(...photos.map(p => p.id), 0) + 1;
  }

  private getNextId(): number {
    return this.nextId++;
  }
}