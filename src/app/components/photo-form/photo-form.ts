
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Photo } from '../../models/photo';

@Component({
  selector: 'app-photo-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './photo-form.html',
  styleUrls: ['./photo-form.css']
})
export class PhotoFormComponent implements OnInit {
  @Input() photo: Photo | null = null;
  @Output() onSubmit = new EventEmitter<Photo>();
  @Output() onCancel = new EventEmitter<void>();

  formData: Photo = {
    id: 0,
    albumId: 1,
    title: '',
    url: '',
    thumbnailUrl: ''
  };

  isEditMode = false;

  ngOnInit(): void {
    if (this.photo) {
      this.formData = { ...this.photo };
      this.isEditMode = true;
    }
  }

  handleSubmit(): void {
    if (this.validateForm()) {
      this.onSubmit.emit(this.formData);
    }
  }

  handleCancel(): void {
    this.onCancel.emit();
  }

  validateForm(): boolean {
    if (!this.formData.title.trim()) {
      alert('El título es requerido');
      return false;
    }
    if (!this.formData.url.trim()) {
      alert('La URL es requerida');
      return false;
    }
    if (!this.formData.thumbnailUrl.trim()) {
      alert('La URL del thumbnail es requerida');
      return false;
    }
    return true;
  }

  generatePlaceholderUrl(): void {
    const randomColor = Math.floor(Math.random()*16777215).toString(16);
  
  }
}