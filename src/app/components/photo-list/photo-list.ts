// src/app/components/photo-list/photo-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoService } from '../../services/photo';
import { Photo } from '../../models/photo';
import { PhotoFormComponent } from '../photo-form/photo-form';

@Component({
  selector: 'app-photo-list',
  standalone: true,
  imports: [CommonModule, PhotoFormComponent],
  templateUrl: './photo-list.html',
  styleUrls: ['./photo-list.css']
})
export class PhotoListComponent implements OnInit {
  photos: Photo[] = [];
  selectedPhoto: Photo | null = null;
  showForm = false;
  loading = true;

  constructor(private photoService: PhotoService) {}

  ngOnInit(): void {
    this.loadPhotos();
  }

  loadPhotos(): void {
    this.loading = true;
    this.photoService.getPhotos().subscribe({
      next: (photos) => {
        this.photos = photos;
        this.photoService.setPhotos(photos);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading photos:', error);
        this.loading = false;
      }
    });
  }

  onAdd(): void {
    this.selectedPhoto = null;
    this.showForm = true;
  }

  onEdit(photo: Photo): void {
    this.selectedPhoto = photo;
    this.showForm = true;
  }

  onDelete(id: number): void {
    if (confirm('¿Estás seguro de eliminar esta foto?')) {
      this.photoService.deletePhoto(id).subscribe({
        next: () => {
          this.photos = this.photos.filter(p => p.id !== id);
        },
        error: (error) => console.error('Error deleting photo:', error)
      });
    }
  }

  onFormSubmit(photo: Photo): void {
    if (this.selectedPhoto) {
    
      this.photoService.updatePhoto(photo.id, photo).subscribe({
        next: (updatedPhoto) => {
          const index = this.photos.findIndex(p => p.id === photo.id);
          if (index !== -1) {
            this.photos[index] = updatedPhoto;
          }
          this.closeForm();
        },
        error: (error) => console.error('Error updating photo:', error)
      });
    } else {
      
      this.photoService.createPhoto(photo).subscribe({
        next: (newPhoto) => {
          this.photos.unshift(newPhoto);
          this.closeForm();
        },
        error: (error) => console.error('Error creating photo:', error)
      });
    }
  }

  onFormCancel(): void {
    this.closeForm();
  }

  private closeForm(): void {
    this.showForm = false;
    this.selectedPhoto = null;
  }
}