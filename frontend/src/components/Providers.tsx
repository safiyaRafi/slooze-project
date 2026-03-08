'use client';

import { ApolloProvider } from '@apollo/client/react';
import { client } from '../lib/apollo-client';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from './ThemeProvider';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ApolloProvider client={client}>
      <ThemeProvider>
        <AuthProvider>
          {children}
        </AuthProvider>
      </ThemeProvider>
    </ApolloProvider>
  );
}
