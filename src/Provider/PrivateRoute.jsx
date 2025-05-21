import React, { useContext } from 'react';
import { AuthContext } from './AuthProvider';
import Loading from '../Component/Loading';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({ children }) => {
    const {loading, user} = useContext(AuthContext);
    const location = useLocation();
    // console.log(location)

    if(loading){
        return <Loading></Loading>
    }
    else if(user && user.email){
        return children;
    }
    else {
        return <Navigate state={location.pathname} to='/login'></Navigate>
    }
};

export default PrivateRoute;