import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../Firebase/Fairbase.init';


const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();


const Login = () => {
    const [user, setUser] = useState(null);
    const handleGoogleSingIn = () => {
        // console.log('google button clicked')

        signInWithPopup(auth, googleProvider)
            .then(result => {
                console.log(result.user)
                setUser(result.user)
            })
            .catch(error => {
                console.log(error)
            })
    }

    const handleGithubSignIN = () => {
         signInWithPopup (auth, githubProvider)
            .then(result => {
                console.log(result.user)
                setUser(result.user)
            })
            .catch(error => {
                console.log(error)
            })

    }
    const handleSignOut = () => {
        signOut(auth)
            .then(() => {
                console.log('sign out hoice')
                setUser(null)
            }).catch(error => {
                console.log(error)
            })
    }
    return (
        <div>
            <h1>This is login</h1>


            {user ?

                <button onClick={handleSignOut}>Sign Out</button> :
                <>
                    <button onClick={handleGoogleSingIn}>Sing In Google</button>
                    <button onClick={handleGithubSignIN}>Sign In GitHub</button>
                </>
            }
            {user && <div>
                <h3>Name:{user.displayName
                }</h3>
                <h3>Email:{user.email}</h3>
                <img src={user.
                    photoURL
                } alt="" />
            </div>}

        </div>
    );
};

export default Login;