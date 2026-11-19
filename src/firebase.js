
import { initializeApp } from 'firebase/app'
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider
} from 'firebase/app-check'

// Enable the App Check debug token for local development.
if (import.meta.env.DEV) {
  self.FIREBASE_APPCHECK_DEBUG_TOKEN = true
}

const firebaseConfig = {
  apiKey: 'AIzaSyDdS1udg3mC9nSkU2-FdGlOCwJ35yghZNU',
  authDomain: 'nexamind-ai-faa4d.firebaseapp.com',
  projectId: 'nexamind-ai-faa4d',
  storageBucket: 'nexamind-ai-faa4d.firebasestorage.app',
  messagingSenderId: '516748836714',
  appId: '1:516748836714:web:4b490d030dcb28eb61ef13'
}

export const app = initializeApp(firebaseConfig)

export const appCheck = initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider(
    '6LctyCAuAAAAANlMyUeX9RoaZtpLqrWSGD9N8WfD'
  ),
  isTokenAutoRefreshEnabled: true
})
