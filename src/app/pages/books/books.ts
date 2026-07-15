import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './books.html',
  styleUrl: './books.css',
})
export class Books {

  searchText = '';
  selectedCategory = '';

  // Add Book Form Toggle
  showAddForm = false;

  // New Book Object
  newBook = {
    title: '',
    author: '',
    year: new Date().getFullYear(),
    category: ''
  };

  books = [
    {
      id: 1,
      title: 'Angular Guide',
      author: 'F. Scott Fitzgerald',
      year: 2003,
      category: 'Technology'
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      year: 1960,
      category: 'Science'
    },
    {
      id: 3,
      title: 'Node JS Basics',
      author: 'George Orwell',
      year: 2004,
      category: 'Programming'
    },
    {
      id: 4,
      title: 'MongoDB Handbook',
      author: 'Jane Austen',
      year: 2013,
      category: 'Technology'
    },
    {
      id: 5,
      title: 'The Catcher in the Rye',
      author: 'J.D. Salinger',
      year: 1951,
      category: 'Fiction'
    }
  ];

  get filteredBooks() {
    return this.books.filter(book => {

      const matchesSearch =
        book.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
        book.author.toLowerCase().includes(this.searchText.toLowerCase()) ||
        book.category.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCategory =
        this.selectedCategory === '' ||
        book.category === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  addBook() {

    if (
      !this.newBook.title ||
      !this.newBook.author ||
      !this.newBook.category
    ) {
      alert('Please fill all fields');
      return;
    }

    this.books.push({
      id: this.books.length + 1,
      title: this.newBook.title,
      author: this.newBook.author,
      year: this.newBook.year,
      category: this.newBook.category
    });

    // Reset form
    this.newBook = {
      title: '',
      author: '',
      year: new Date().getFullYear(),
      category: ''
    };

    this.showAddForm = false;

    alert('Book Added Successfully!');
  }

}