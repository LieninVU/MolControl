import React, { createContext, useContext, useReducer } from 'react';

// Create User Context
const UserContext = createContext();

// Initial state
const initialState = {
  user: null,
  isAuthenticated: false,
  points: 0
};

// Reducer function
const userReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
        points: action.payload.points
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        points: 0
      };
    case 'UPDATE_POINTS':
      return {
        ...state,
        points: action.payload
      };
    default:
      return state;
  }
};

// Provider component
export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);

  const login = (userData) => {
    dispatch({ type: 'LOGIN', payload: userData });
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const updatePoints = (points) => {
    dispatch({ type: 'UPDATE_POINTS', payload: points });
  };

  return (
    <UserContext.Provider value={{ 
      user: state.user, 
      isAuthenticated: state.isAuthenticated, 
      points: state.points,
      login, 
      logout, 
      updatePoints 
    }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook to use user context
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};