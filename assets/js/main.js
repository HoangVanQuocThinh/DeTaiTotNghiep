import './nav.js';
import './search.js';
import './facilities.js';
import { initAuth } from './auth.js';
import { initContactForm } from './contact.js';
import { initReviews } from './reviews.js';

window.addEventListener('DOMContentLoaded', () => {
    console.log('App modules loaded.');
    initAuth();
    initContactForm();
    initReviews();
});
