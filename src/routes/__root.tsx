import * as React from 'react'
import {Navigate, Outlet, createRootRoute } from '@tanstack/react-router'
import Home from '../pages/nav'
import Footer from '../pages/footer'



export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: () => <Navigate to="/" replace />

})

function RootComponent() {
  return (
    <React.Fragment>
   <Home/>
      <Outlet />
      <Footer/>
    </React.Fragment>
  )
}
