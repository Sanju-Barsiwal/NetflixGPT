import React, { useRef, useState } from 'react';
import Header from './Header';
import Validate from '../utils/Validate';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../utils/firebase';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { BG_IMG, USER_AVATAR } from '../utils/constants';

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const dispatch = useDispatch();
  const email = useRef(null);
  const password = useRef(null);
  const fullName = useRef(null);

  const handleValidate = () => {
    console.log(email.current.value);
    console.log(password.current.value);
    //console.log(fullName.current.value);
    const message = Validate(
      email.current.value,
      password.current.value,
      //   fullName.current.value,
    );
    setErrorMessage(message);

    if (message) return;
    if (!isSignIn) {
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          updateProfile(user, {
            displayName: fullName.current.value,
            photoURL: USER_AVATAR,
          })
            .then(() => {
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                }),
              );
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
          console.log(user);

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + '-' + errorMessage);
          // ..
        });
    } else {
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + '-' + errorMessage);
        });
    }
  };

  const toggleSignIn = () => {
    setIsSignIn(!isSignIn);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img src={BG_IMG} alt="bg" />
      </div>
      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="w-3/12 absolute p-12 bg-black m-36 mx-auto right-0 left-0 rounded-sm text-white bg-opacity-80"
        >
          <h1 className="font-bold text-3xl py-4">
            {isSignIn ? 'Sign In' : 'Sign Up'}
          </h1>
          {!isSignIn && (
            <input
              ref={fullName}
              type="text"
              placeholder="Full Name"
              className="p-2 my-4 w-full bg-gray-300 rounded-sm text-black"
            />
          )}
          <input
            ref={email}
            type="text"
            placeholder="Email or Mobile Number"
            className="p-2 my-4 w-full bg-gray-300 rounded-sm text-black"
          />
          <input
            ref={password}
            type="password"
            placeholder="password"
            className="p-2 my-4 w-full bg-gray-300 rounded-sm text-black"
          />
          <p className="text-red-500 text-lg py-2">{errorMessage}</p>
          <button
            className="p-4 my-6 bg-red-700 w-full rounded-lg"
            onClick={handleValidate}
          >
            {isSignIn ? 'Sign In' : 'Sign Up'}
          </button>
          <p className="py-4 cursor-pointer" onClick={toggleSignIn}>
            {isSignIn
              ? 'New to Netflix? Sign Up Now'
              : 'Already registered. Sign In'}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
