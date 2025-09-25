"use client";
import React, { Children, useEffect, useState } from 'react';
import axios from 'axios';
import { useUser } from '@clerk/nextjs';
import { UserDetailContext } from '@/context/UserDetailContext';


export type UsersDetail = {
    name: string;
    email: string;
    credits: number;
};

function Provider({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    const { user } = useUser();
    const [userDetails, setUserDetails] = useState<any>();

    useEffect(() => {
        if (user) {
            createNewUser();
        }
    }, [user]);

    const createNewUser = async () => {
        try {
            const result = await axios.post('/api/users');
            console.log(result.data);
            setUserDetails(result.data)
            
        } catch (error) {
            console.error("Failed to create user", error);
        }
    };

   return (
    <div>
      <UserDetailContext.Provider value={{ userDetails, setUserDetails }}>
        {children}
      </UserDetailContext.Provider>
    </div>
  );
};

export default Provider;