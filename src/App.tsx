import './App.css'
import { isLoggedIn } from './services/authServices'
import AuthenticatedRoutes from './components/AuthenticatedRoutes'
import { useQuery } from '@tanstack/react-query';

function App() {
  const { data: isAuth, isLoading } = useQuery({
    queryKey: ["is-logged-in"],
    queryFn: isLoggedIn,
    staleTime: 1000 * 60 * 5,
    retry: 1,
    refetchOnWindowFocus: false,
    refetchInterval: false,
  });

  

  if (isLoading) {
    return <div>Loading...</div>; // You can replace this with a proper loader
  }

  return (
    <AuthenticatedRoutes isAuth={!!isAuth} />
  )
}

export default App;

