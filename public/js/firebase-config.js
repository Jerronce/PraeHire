// Keep the existing Firebase app and account session; never initialize a second one.
export {auth,db,functions} from './firebase.js';
import {getApp} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import {getStorage} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js';
export const storage=getStorage(getApp());
