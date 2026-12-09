import firebasemock from "firebase-mock";
const mockdatabase = new firebasemock.MockFirebase();
//const mockfirestore = new firebasemock.MockFirestore();
mockdatabase.autoFlush(1);

const mocksdk = new firebasemock.MockFirebaseSdk(
  // RTDB
  path => (path ? mockdatabase.child(path) : mockdatabase),
  () => null
  // FIRESTORE
  // () => mockfirestore,
  // () => null,
  // () => null
);

const firebaseApp = mocksdk.initializeApp();
const db = firebaseApp.database();

export default db;
