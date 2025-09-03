import { Box } from "@chakra-ui/react"
import EditorCode from "./components/EditorCode"


const App = () => {
  return (
    <Box minH="100vh" bg="#f0a19" color="gray.500" px={6} py={8}  >  
       <EditorCode  />
    </Box>

   
  )
}

export default App