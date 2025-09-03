import { Box, Button, Text } from "@chakra-ui/react"
import { executeCode } from "../api";
import { useState } from "react";




const Output = ({editorRef,language}) => {

    const [Output, setOutput] = useState(null)
    const [isLoading , setIsLoading] = useState(null)


    const runCode = async () => {
        const sourceCode = editorRef.current.getValue()  ; 
        console.log(sourceCode)
        if(!sourceCode) return ;
        try {
            setIsLoading(true)
            const {run:result} = await executeCode(language , sourceCode)
            setOutput(result.output.split("\n"))
        } catch (error) {
            console.log(error)
        } finally{
            setIsLoading(false)
        }

    }




  return (
     <Box w="50%">
        <Text  mb={2} fontSize="lg"> Output </Text>

        <Button isLoading= {isLoading}  variant={"outline"} colorScheme="green" mb={4} onClick={runCode} >
            Run Code
        </Button>

        <Box h="75vh"  p={2} border="1px solid" borderRadius={4} borderColor={"#333"}    >

              {Output ? 
                 Output.map((line, i ) => 
                     <Text key={i}> {line} </Text> )
              : "Click 'Run Code' to see the output here."}
        </Box>


     </Box>

  )
}

export default Output