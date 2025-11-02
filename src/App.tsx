import './App.css'
import AddPostForm from './components/AddPostForm';
import Posts from './components/Posts';
import UserProfile from './components/UserProfile';
import UserPosts from './components/UserPosts';

function App() {
  

  return (
    <>
      <div>
        <h1>React Query Example</h1>
        <AddPostForm />
        <Posts />
        <UserProfile userId={1} />
        <UserPosts userId={1} />
      </div>
    </>
  )
}

export default App
