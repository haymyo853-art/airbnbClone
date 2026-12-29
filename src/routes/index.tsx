import { createFileRoute } from '@tanstack/react-router'



import App from '../pages/card'



export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <>
  
  
  
  <App/>
  </>
}
