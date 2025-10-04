import { useEffect, useState } from 'react';
import { supabase } from '../supbaseClient';
import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // Listen for auth state changes
    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => subscription?.subscription?.unsubscribe();
  }, []);
  //sign up function
  const signUp = async () =>{
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    });
  };
  // Sign out function
  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.log('Error signing out:', error.message);
  };

  // **This is the actual render**
  if (!session) {
 
    // return (<div>
      return <Auth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} />;
    {/* <button onClick={signUp}>Sign in with gooole</button> */}
    //  </div>);
    

    
  }

  return (
    <div>
      <h2>Welcome, {session.user.email}</h2>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}

export default App;
